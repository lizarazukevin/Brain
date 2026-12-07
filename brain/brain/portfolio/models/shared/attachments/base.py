from django.contrib.contenttypes.fields import GenericForeignKey
from django.contrib.contenttypes.models import ContentType
from django.db import models
from django.utils.translation import gettext_lazy as _


class AttachedItem(models.Model):
    """
    Base for all shared models.
    """

    content_type = models.ForeignKey(ContentType, on_delete=models.CASCADE)
    object_id = models.PositiveIntegerField()
    parent = GenericForeignKey("content_type", "object_id")

    order = models.PositiveIntegerField(_("display order"), default=0)

    class Meta:
        abstract = True
        ordering = ["order", "id"]
        indexes = [
            models.Index(
                fields=["content_type", "object_id"],
                name="%(app_label)s_%(class)s_parent_idx",
            ),
        ]
