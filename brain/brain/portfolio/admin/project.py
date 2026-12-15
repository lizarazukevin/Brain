from django.contrib import admin
from django.utils.translation import gettext_lazy as _

from brain.portfolio.admin.shared import ATTACHMENT_INLINES
from brain.portfolio.admin.shared import build_skill_inline
from brain.portfolio.models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ["name", "status", "start_date", "end_date", "order"]
    list_editable = ["order"]
    list_filter = ["status"]
    search_fields = ["name", "objective"]
    ordering = ["-start_date", "order"]
    prepopulated_fields = {"slug": ("name",)}
    inlines = [build_skill_inline(Project), *ATTACHMENT_INLINES]
    fieldsets = (
        (
            None,
            {
                "fields": ("name", "url", "slug"),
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
