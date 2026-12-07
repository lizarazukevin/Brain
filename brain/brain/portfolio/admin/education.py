from django.contrib import admin
from django.utils.translation import gettext_lazy as _

from brain.portfolio.admin.shared import ATTACHMENT_INLINES
from brain.portfolio.admin.shared import build_skill_inline
from brain.portfolio.models import Education


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = [
        "institution",
        "degree_title",
        "degree_level",
        "major",
        "status",
        "start_date",
        "end_date",
        "order",
    ]
    list_editable = ["order"]
    list_filter = ["status", "degree_level"]
    search_fields = ["institution", "degree_title", "major"]
    ordering = ["-start_date", "order"]
    prepopulated_fields = {"slug": ("institution", "degree_title")}
    inlines = [build_skill_inline(Education), *ATTACHMENT_INLINES]
    fieldsets = (
        (
            None,
            {
                "fields": ("institution", "location", "slug"),
            },
        ),
        (
            _("Degree"),
            {
                "fields": ("degree_level", "degree_title", "major", "minor", "gpa"),
            },
        ),
        (
            _("Dates"),
            {
                "fields": ("start_date", "end_date", "status"),
            },
        ),
        (
            _("Details"),
            {
                "fields": ("description", "logo_url", "order"),
            },
        ),
    )
