from __future__ import annotations

import logging
from dataclasses import dataclass

from celery import shared_task
from django.conf import settings
from django.core.cache import cache

from brain.portfolio.models import Profile
from brain.portfolio.services.github import GithubStats
from brain.portfolio.services.github import GithubStatsError
from brain.portfolio.services.github import fetch_github_stats
from brain.portfolio.services.github import get_github_username
from brain.portfolio.services.medium import fetch_medium_articles
from brain.portfolio.services.medium import get_medium_username

logger = logging.getLogger(__name__)

# Bump when payload dataclass shape changes so stale cache entries are ignored.
_CACHE_VERSION = "v1"

# Present key treated as None, does not re-enqueue
_EMPTY = "__portfolio_stats_empty__"

# TODO: Keep FAILURE_CACHE_TTL_SECONDS and NO_CONFIG_CACHE_TTL_SECONDS
# aligned with the Celery Beat / Flower refresh interval.
# Previously 12h due to Medium API quota constraints; now 5 days to
# stay within the remaining quota until the next monthly reset.
FAILURE_CACHE_TTL_SECONDS = 5 * 24 * 60 * 60  # 5d
NO_CONFIG_CACHE_TTL_SECONDS = 5 * 24 * 60 * 60  # 5d

REFRESH_ENQUEUED_TTL_SECONDS = 60  # 60s: dedupe queue spam on cold cache
REFRESH_LOCK_TTL_SECONDS = 120  # 2m: mutex for the actual fetch

_REFRESH_ENQUEUED_KEY = f"portfolio:stats:{_CACHE_VERSION}:refresh:enqueued"
_REFRESH_LOCK_KEY = f"portfolio:stats:{_CACHE_VERSION}:refresh:lock"


@dataclass(frozen=True)
class GithubStatsPayload:
    repos: int | None = None
    prs: int | None = None


@dataclass(frozen=True)
class MediumStatsPayload:
    articles: int | None = None


@dataclass(frozen=True)
class PortfolioStats:
    github: GithubStatsPayload | None = None
    medium: MediumStatsPayload | None = None


def _cache_ttl() -> int:
    return settings.PORTFOLIO_STATS_CACHE_TTL


def _github_key(profile: Profile) -> str:
    return f"portfolio:stats:{_CACHE_VERSION}:github:{profile.pk}"


def _medium_key(profile: Profile) -> str:
    return f"portfolio:stats:{_CACHE_VERSION}:medium:{profile.pk}"


def _refresh_github(profile: Profile) -> None:
    key = _github_key(profile)
    username = get_github_username(profile)
    if username is None:
        cache.set(key, _EMPTY, timeout=NO_CONFIG_CACHE_TTL_SECONDS)
        return

    try:
        stats: GithubStats = fetch_github_stats(username)
    except GithubStatsError:
        logger.exception("Could not fetch GitHub stats for %s", username)
        cache.set(key, _EMPTY, timeout=FAILURE_CACHE_TTL_SECONDS)
        return

    cache.set(
        key,
        GithubStatsPayload(repos=stats.repos, prs=stats.prs),
        timeout=_cache_ttl(),
    )


def _refresh_medium(profile: Profile) -> None:
    key = _medium_key(profile)

    if get_medium_username(profile) is None:
        cache.set(key, _EMPTY, timeout=NO_CONFIG_CACHE_TTL_SECONDS)
        return

    # MEDIUM_USER_ID is hard coded to avoid API calls
    articles = fetch_medium_articles()
    if articles is None:
        cache.set(key, _EMPTY, timeout=FAILURE_CACHE_TTL_SECONDS)
        return

    cache.set(key, MediumStatsPayload(articles=articles), timeout=_cache_ttl())


def _enqueue_refresh() -> None:
    """Best-effort enqueue, deduped to once per 60s across all callers."""
    if not cache.add(_REFRESH_ENQUEUED_KEY, "1", timeout=REFRESH_ENQUEUED_TTL_SECONDS):
        return
    try:
        refresh_portfolio_stats.delay()
    except Exception:
        logger.exception("Could not enqueue portfolio stats refresh")
        cache.delete(_REFRESH_ENQUEUED_KEY)


def get_stats() -> PortfolioStats:
    """Cache-only read. Never blocks on the network.

    On a cold cache, enqueues a background refresh and returns None
    placeholders; the footer renders '--' until the task completes.
    """
    profile = Profile.objects.first()
    if profile is None:
        return PortfolioStats()

    github_raw = cache.get(_github_key(profile))
    medium_raw = cache.get(_medium_key(profile))

    if github_raw is None or medium_raw is None:
        _enqueue_refresh()

    return PortfolioStats(
        github=None if github_raw in (None, _EMPTY) else github_raw,
        medium=None if medium_raw in (None, _EMPTY) else medium_raw,
    )


@shared_task(name="brain.portfolio.refresh_portfolio_stats")
def refresh_portfolio_stats() -> None:
    """Fetch upstream stats and populate the cache.

    Called by beat, by the request path on cache miss, and (optionally) by a
    Profile post_save signal. Guarded by a mutex so overlapping triggers
    don't stampede upstream.
    """
    if not cache.add(_REFRESH_LOCK_KEY, "1", timeout=REFRESH_LOCK_TTL_SECONDS):
        return
    try:
        profile = Profile.objects.first()
        if profile is None:
            return
        _refresh_github(profile)
        _refresh_medium(profile)
    finally:
        cache.delete(_REFRESH_LOCK_KEY)
