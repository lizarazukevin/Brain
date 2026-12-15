from django.contrib import admin
from django.utils.translation import gettext_lazy as _

from brain.portfolio.admin.shared import ATTACHMENT_INLINES
from brain.portfolio.admin.shared import build_skill_inline
from brain.portfolio.models import WorkExperience


@admin.register(WorkExperience)
class WorkExperienceAdmin(admin.ModelAdmin):
    list_display = [
        "role",
        "company",
        "location",
        "employment_type",
        "status",
        "start_date",
        "end_date",
        "order",
    ]
    list_editable = ["order"]
    list_filter = ["company", "employment_type", "status"]
    search_fields = ["role", "company", "objective"]
    ordering = ["-start_date", "order"]
    inlines = [build_skill_inline(WorkExperience), *ATTACHMENT_INLINES]
    fieldsets = (
        (
            None,
            {
                "fields": (
                    "company",
                    "url",
                    "location",
                    "role",
                    "employment_type",
                    "slug",
                ),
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
                "fields": ("objective", "description", "logo_url", "order"),
            },
        ),
    )
