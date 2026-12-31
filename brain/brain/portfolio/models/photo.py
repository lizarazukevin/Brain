from django.db import models
from django.db.models.signals import post_delete
from django.dispatch import receiver
from django.utils.translation import gettext_lazy as _

from .shared import Captioned
from .shared.storage import delete_on_commit
from .shared.storage import gallery_image


class PhotoQuerySet(models.QuerySet):
    """Reusable queries for Photo records."""

    def dated(self):
        """Exclude photos without a capture date from gallery queries."""
        return self.filter(captured_at__isnull=False)


class Photo(Captioned, models.Model):
    # Deleting an Album also deletes its related Photo records.
    album = models.ForeignKey("Album", on_delete=models.CASCADE, related_name="photos")
    captured_at = models.DateTimeField(
        _("captured at"),
        null=True,
        blank=True,
        db_index=True,
        help_text=_("Camera's local time. Hidden from the site while empty."),
    )

    # Files
    # Generated image variants; original retains full resolution, while
    # large and thumb are optimized sizes for different display contexts.
    original = gallery_image(_("full size, metadata removed"), editable=False)
    large = gallery_image(_("large"), editable=False)
    thumb = gallery_image(_("thumbnail"), editable=False)
    width = models.PositiveIntegerField(editable=False)
    height = models.PositiveIntegerField(editable=False)

    # Camera metadata extracted from the uploaded image's EXIF data.
    camera_key = models.SlugField(max_length=100, blank=True, default="")
    camera_label = models.CharField(_("camera"), max_length=100, blank=True, default="")
    lens_model = models.CharField(_("lens"), max_length=100, blank=True, default="")
    focal_length_mm = models.FloatField(_("focal length"), null=True, blank=True)
    aperture = models.FloatField(_("aperture"), null=True, blank=True)
    shutter_speed = models.CharField(
        _("shutter"),
        max_length=20,
        blank=True,
        default="",
    )
    iso = models.PositiveIntegerField(_("ISO"), null=True, blank=True)

    # Location metadata extracted from EXIF or supplied as an override.
    location_name = models.CharField(
        _("location override"),
        max_length=120,
        blank=True,
        default="",
    )
    city = models.CharField(max_length=80, blank=True, default="")
    region = models.CharField(max_length=80, blank=True, default="")
    country = models.CharField(max_length=80, blank=True, default="")
    country_code = models.CharField(max_length=2, blank=True, default="")

    # Coordinates are retained internally for geocoding, not API serialization.
    lat = models.FloatField(null=True, blank=True, editable=False)  # never serialized
    lng = models.FloatField(null=True, blank=True, editable=False)  # never serialized

    # Expose PhotoQuerySet methods through Photo.objects (e.g. Photo.objects.dated()).
    objects = PhotoQuerySet.as_manager()

    class Meta:
        ordering = ["-captured_at", "-id"]
        verbose_name = _("photo")
        verbose_name_plural = _("photos")

    def __str__(self):
        return self.name

    @property
    def name(self) -> str:
        """Generate a stable, human-readable filename from capture date and ID."""
        day = self.captured_at.strftime("%Y%m%d") if self.captured_at else "undated"
        return f"{day}-{self.pk or 0:04d}.webp"

    @property
    def location(self) -> str:
        """Prefer the manual location override, falling back to city and country."""
        return self.location_name or ", ".join(filter(None, [self.city, self.country]))


@receiver(post_delete, sender=Photo)
def delete_photo_files(sender, instance, **kwargs):
    """
    Clean up all image variants after a Photo database record is deleted.

    Also runs when the parent Album is deleted through its CASCADE relationship.
    """
    delete_on_commit(instance.original, instance.large, instance.thumb)
