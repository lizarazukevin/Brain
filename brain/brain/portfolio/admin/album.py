from django import forms
from django.contrib import admin
from django.contrib import messages
from django.utils.html import format_html
from django.utils.translation import gettext_lazy as _

from brain.portfolio.models import Album
from brain.portfolio.models import Photo
from brain.portfolio.models.shared.storage import delete_on_commit
from brain.portfolio.services.images import encode
from brain.portfolio.services.images import load
from brain.portfolio.services.photos import add_photo

from .fields import MultipleFileField

MAX_BATCH = 10


class AlbumForm(forms.ModelForm):
    """Album editor interface with transient multi-photo uploads."""

    # Form-only field; each upload becomes a separate Photo record.
    uploads = MultipleFileField(
        label=_("Add photos"),
        required=False,
        max_files=MAX_BATCH,
    )

    # Plain FileField accepts HEIC; clean_cover handles image processing.
    cover = forms.FileField(
        label=_("Upload a cover"),
        required=False,
        widget=forms.ClearableFileInput,
    )

    class Meta:
        model = Album
        fields = ("title", "slug", "status", "description", "cover", "cover_photo")

    def __init__(self, *args, **kwargs):
        """Override to restrict cover choices to only this album's uploaded photos."""
        super().__init__(*args, **kwargs)
        self.fields["cover_photo"].queryset = Photo.objects.filter(
            album_id=self.instance.pk,
        )

    def clean_cover(self):
        """
        Django automatically calls this during form field validation.
        https://docs.djangoproject.com/en/stable/ref/forms/validation/#cleaning-a-specific-field-attribute
        """
        upload = self.cleaned_data.get("cover")

        if not upload or "cover" not in self.changed_data:
            return upload

        try:
            image = load(upload)
        except (OSError, ValueError) as error:
            raise forms.ValidationError(_("Not a readable image.")) from error

        return encode(image, "cover", 1600)


class PhotoInline(admin.TabularInline):
    """
    Display existing album photos without allowing inline creation.
    Photos are automatically discovered by using ForeignKey on model.
    """

    model = Photo
    extra = 0
    fields = ("preview", "name", "caption", "captured_at", "location_name")
    readonly_fields = ("preview", "name")
    show_change_link = True

    def has_add_permission(self, request, obj=None):
        """Disable inline creation; photos are uploaded through AlbumForm."""
        return False

    @admin.display(description=_("preview"))
    def preview(self, photo: Photo):
        """Render the thumbnail for an individual Photo record."""
        return format_html('<img src="{}" height="60" alt="">', photo.thumb.url)


@admin.register(Album)
class AlbumAdmin(admin.ModelAdmin):
    form = AlbumForm
    list_display = ("title", "status", "created_at")
    search_fields = ("title",)
    prepopulated_fields = {"slug": ("title",)}
    inlines = [PhotoInline]

    def save_model(self, request, obj, form, change):
        """Override ModelAdmin.save_model(), called when the parent Album is saved."""

        # Save old items for comparison
        old_cover = form.initial.get("cover")

        super().save_model(request, obj, form, change)

        # Delete unused files saved in storage (e.g. cover)
        if old_cover and old_cover.name != obj.cover.name:
            delete_on_commit(old_cover)

    def save_related(self, request, form, formsets, change):
        """
        Overrides ModelAdmin.save_related(), called after model is saved.
        Persist uploaded photos after the Album has been saved because
        photos require an album to reference.
        """

        super().save_related(request, form, formsets, change)

        # 'uploads' is a form-only field, not an Album model field.
        # Process each validated upload after the Album has a database identity.
        for upload in form.cleaned_data.get("uploads", []):
            self._add_upload(request, form.instance, upload)

    def _add_upload(self, request, album, upload):
        """Create one Photo and report any processing issues in the admin."""
        try:
            photo = add_photo(album, upload)
        except (OSError, ValueError) as error:
            self.message_user(request, f"{upload.name}: {error}", messages.ERROR)
            return

        # Photos without capture dates are created but remain hidden from the gallery.
        if photo.captured_at is None:
            message = f"{upload.name} is hidden until you add a capture date."
            self.message_user(request, message, messages.WARNING)
