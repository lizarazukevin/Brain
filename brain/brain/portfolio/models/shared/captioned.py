from django.db import models
from django.utils.translation import gettext_lazy as _


class Captioned(models.Model):
    caption = models.CharField(
        _("caption"),
        max_length=200,
        blank=True,
        default="",
        help_text=_("Shown under the image and used as its alt text."),
    )

    class Meta:
        abstract = True
