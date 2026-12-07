from django.db import models
from django.utils.translation import gettext_lazy as _


class Status(models.TextChoices):
    """
    DRAFT    - not ready; hidden from the public site.
    PENDING  - still being built; shown, marked as in progress.
    ACTIVE   - finished and readily available.
    COMPLETED - completed its intended goal
    INACTIVE - no longer accessible; kept as history.
    """

    DRAFT = "draft", _("Draft")
    PENDING = "pending", _("Pending")
    ACTIVE = "active", _("Active")
    COMPLETED = "completed", _("Completed")
    INACTIVE = "inactive", _("Inactive")


class PublishableQuerySet(models.QuerySet):
    def visible(self):
        """Everything that should appear on the public site."""
        return self.exclude(status=Status.DRAFT)


class Publishable(models.Model):
    """
    For anything that opens a detail page: a shareable slug and a status.

        class Project(Publishable, models.Model): ...

    Public code should query `Project.objects.visible()`, never `.all()`,
    so pending items can never leak.
    """

    # TODO: Remove the null/blank once slugs are filled in
    slug = models.SlugField(
        _("slug"),
        max_length=120,
        unique=True,
        null=True,
        blank=True,
    )
    status = models.CharField(
        _("status"),
        max_length=12,
        choices=Status,
        default=Status.DRAFT,
        help_text=_("Draft hides this from the public site."),
    )

    objects = PublishableQuerySet.as_manager()

    class Meta:
        abstract = True
