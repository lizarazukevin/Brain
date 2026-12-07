from django.db import models
from django.utils.translation import gettext_lazy as _

from .base import AttachedItem


class LinkType(models.TextChoices):
    REPO = "repo", _("Repository")
    PAPER = "paper", _("Paper")
    ARTICLE = "article", _("Article")
    DEMO = "demo", _("Demo")
    OTHER = "other", _("Other")


class Link(AttachedItem):
    """An external reference: repo, paper, article, demo."""

    title = models.CharField(_("title"), max_length=200)
    url = models.URLField(_("url"))
    kind = models.CharField(
        _("kind"),
        max_length=10,
        choices=LinkType,
        default="other",
    )

    def __str__(self):
        return self.title
