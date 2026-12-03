from unittest.mock import patch

import pytest
from django.core.cache import cache

from brain.portfolio.models import Profile
from brain.portfolio.services import stats as stats_module
from brain.portfolio.services.github import GithubStatsError


@pytest.fixture
def profile(db):
    return Profile.objects.create(
        github_url="https://github.com/octocat",
        medium_url="https://medium.com/@octocat",
    )


@pytest.fixture(autouse=True)
def _clear_stats_cache():
    # The _EMPTY sentinel and refresh lock/dedupe keys persist between tests
    # if the cache backend is shared. Clear around every test to isolate.
    cache.clear()
    yield
    cache.clear()


def test_get_stats_does_not_hit_upstream(profile):
    with (
        patch.object(stats_module, "fetch_github_stats") as gh,
        patch.object(stats_module, "fetch_medium_articles") as med,
        patch.object(stats_module, "_enqueue_refresh") as enq,
    ):
        result = stats_module.get_stats()

    gh.assert_not_called()
    med.assert_not_called()
    enq.assert_called_once()
    assert result.github is None
    assert result.medium is None


def test_failure_sentinel_blocks_reenqueue(profile):
    article_count = 3

    with (
        patch.object(
            stats_module,
            "fetch_github_stats",
            side_effect=GithubStatsError(),
        ),
        patch.object(stats_module, "fetch_medium_articles", return_value=article_count),
    ):
        stats_module.refresh_portfolio_stats()

    with patch.object(stats_module, "_enqueue_refresh") as enq:
        result = stats_module.get_stats()

    enq.assert_not_called()
    assert result.github is None
    assert result.medium is not None
    assert result.medium.articles == article_count
