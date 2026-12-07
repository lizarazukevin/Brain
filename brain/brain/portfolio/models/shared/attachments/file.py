from django.core.validators import FileExtensionValidator
from django.db import models
from django.utils.translation import gettext_lazy as _

from .base import AttachedItem


class File(AttachedItem):
    """A document shown in the in-page viewer (papers, slides, one-pagers)."""

    title = models.CharField(_("title"), max_length=200)
    file = models.FileField(
        _("file"),
        upload_to="portfolio/files/",
        validators=[FileExtensionValidator(["pdf"])],
        help_text=_("PDF only so the viewer can render it."),
    )

    def __str__(self):
        return self.title
