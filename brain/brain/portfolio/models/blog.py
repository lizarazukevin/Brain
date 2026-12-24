from django.db import models
from django.utils.translation import gettext_lazy as _

from brain.portfolio.models.shared import Publishable


class Blog(Publishable, models.Model):
    """
    A blog entry for life, career, and technical subjects.
    """

    title = models.CharField(_("title"), max_length=100, unique=True)
    created_at = models.DateField(_("created at"), auto_now_add=True)
    content = models.TextField(_("content"), blank=True, default="")

    class Meta:
        ordering = ["-created_at"]
        verbose_name = _("blog")
        verbose_name_plural = _("blogs")

    def __str__(self):
        return f"{self.title}"
