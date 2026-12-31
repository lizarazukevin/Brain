from django.db import models
from django.db.models.signals import post_delete
from django.dispatch import receiver
from django.utils.translation import gettext_lazy as _

from .photo import Photo
from .shared import Publishable
from .shared import PublishableQuerySet
from .shared.storage import delete_on_commit
from .shared.storage import gallery_image


class AlbumQuerySet(PublishableQuerySet):
    """
    Reusable queries for Album records.

    Inherits shared publishing filters from PublishableQuerySet.
    Django associates this QuerySet with Album through as_manager().
    """

    def listed(self):
        """
        Return albums eligible for the public gallery.

        An album must be visible and contain at least one photo with
        a capture date. Also annotate its date range and preload the
        related photos needed to render the gallery efficiently.
        """

        # Only photos with capture dates count toward gallery eligibility.
        dated = models.Q(photos__captured_at__isnull=False)

        return (
            # Shared visibility from PublishableQuerySet
            self.visible()
            # Calculate gallery metadata in the db rather than in Python.
            .annotate(
                photo_count=models.Count("photos", filter=dated),
                started_at=models.Min("photos__captured_at"),
                ended_at=models.Max("photos__captured_at"),
            )
            # Exclude albums without dated photos.
            .filter(photo_count__gt=0)
            # Load selected cover photo using SQL JOIN.
            .select_related("cover_photo")
            # Preload dated photos in one additional query.
            # to_attr stores results as album.visible_photos, rather
            # than replacing normal album.photos relationship.
            .prefetch_related(
                models.Prefetch(
                    "photos",
                    queryset=Photo.objects.dated(),
                    to_attr="visible_photos",
                ),
            )
            # Show albums by their earliest capture date, newest first.
            .order_by("-started_at", "-id"),
        )


class Album(Publishable, models.Model):
    """A set of photos. Dates and sizes come from the photos in it."""

    title = models.CharField(_("title"), max_length=100, unique=True)
    description = models.TextField(_("description"), blank=True, default="")
    cover = gallery_image(_("uploaded cover"), blank=True)
    cover_photo = models.ForeignKey(
        "Photo",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="+",
    )
    created_at = models.DateTimeField(_("created at"), auto_now_add=True)

    # Create an Album-specific manager from AlbumQuerySet.
    # This exposes its methods through Album.objects, e.g. Album.objects.listed().
    # The QuerySet's model is Album, so self inside its methods represents
    # a query being built for Album records.
    objects = AlbumQuerySet.as_manager()

    class Meta:
        verbose_name = _("album")
        verbose_name_plural = _("albums")

    def __str__(self):
        return self.title

    @property
    def cover_image(self):
        """Uploaded cover, else the chosen photo, else the newest. Needs listed()."""
        if self.cover:
            return self.cover
        chosen = self.cover_photo
        if chosen and chosen.captured_at and chosen.album_id == self.pk:
            return chosen.thumb
        return self.visible.photos[0].thumb


@receiver(post_delete, sender=Album)
def delete_album_files(sender, instance, **kwargs):
    """
    Clean up files owned by an Album after its database record is deleted.

    Related Photos are deleted through the ForeignKey cascade, and each
    Photo's own post_delete receiver handles its image files.
    """
    delete_on_commit(instance.cover)
