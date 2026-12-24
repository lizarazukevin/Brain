from django.contrib import admin
from django.utils.translation import gettext_lazy as _

from brain.portfolio.models import Blog


@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = ("title", "created_at", "status")
    search_fields = ("title",)
    ordering = ("-created_at",)

    readonly_fields = ("created_at",)

    fieldsets = (
        (
            None,
            {
                "fields": ("title", "slug"),
            },
        ),
        (
            _("Dates"),
            {
                "fields": ("created_at", "status"),
            },
        ),
        (
            _("Details"),
            {
                "fields": ("content",),
            },
        ),
    )
