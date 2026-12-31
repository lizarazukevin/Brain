from django.contrib import admin

from brain.portfolio.models import Photo


@admin.register(Photo)
class PhotoAdmin(admin.ModelAdmin):
    list_display = ("name", "album", "captured_at", "location", "camera_label")
    list_filter = ("album", ("captured_at", admin.EmptyFieldListFilter))

    def has_add_permission(self, request):
        """Override ModelAdmin permission to prevent manual photo creation."""
        # Photos are created through album uploads so image processing and metadata
        # extraction are handled consistently by the add_photo service.
        return False
