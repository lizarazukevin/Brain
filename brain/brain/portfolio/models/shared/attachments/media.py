from django.db import models
from django.utils.translation import gettext_lazy as _

from .base import AttachedItem


class Media(AttachedItem):
    """A picture or snapshot. Needs Pillow installed for ImageField."""

    image = models.ImageField(_("image"), upload_to="portfolio/media/")
    caption = models.CharField(
        _("caption"),
        max_length=200,
        blank=True,
        default="",
        help_text=_("Shown under the image and used as its alt text."),
    )

    class Meta(AttachedItem.Meta):
        verbose_name_plural = _("media")

    def __str__(self):
        return self.caption or self.image.name
