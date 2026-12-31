from django.db import models
from django.utils.translation import gettext_lazy as _

from brain.portfolio.models.shared.captioned import Captioned

from .base import AttachedItem


class Media(Captioned, AttachedItem):
    """A picture or snapshot. Needs Pillow installed for ImageField."""

    image = models.ImageField(_("image"), upload_to="portfolio/media/")

    class Meta(AttachedItem.Meta):
        verbose_name_plural = _("media")

    def __str__(self):
        return self.caption or self.image.name
