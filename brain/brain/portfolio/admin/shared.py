from django.contrib import admin
from django.contrib.contenttypes.admin import GenericTabularInline
from django.utils.translation import gettext_lazy as _

from brain.portfolio.models.shared.attachments.file import File
from brain.portfolio.models.shared.attachments.link import Link
from brain.portfolio.models.shared.attachments.media import Media


def build_skill_inline(parent_model):
    """
    Skills are a many-to-many, so Django edits them through a hidden "through"
    table. This builds the inline for any model with a `skills` field, so
    WorkExperience and Project share one definition.
    """

    class SkillInline(admin.TabularInline):
        model = parent_model.skills.through
        extra = 1
        verbose_name = _("skill")
        verbose_name_plural = _("skills")

    return SkillInline


# Link, Media, and File are not registered as their own admin pages. They are
# only ever edited from the page of the thing they belong to.
class LinkInline(GenericTabularInline):
    model = Link
    extra = 0
    fields = ["title", "url", "kind", "order"]


class MediaInline(GenericTabularInline):
    model = Media
    extra = 0
    fields = ["image", "caption", "order"]


class FileInline(GenericTabularInline):
    model = File
    extra = 0
    fields = ["title", "file", "order"]


# Add to any admin whose model uses HasAttachments:
ATTACHMENT_INLINES = [LinkInline, MediaInline, FileInline]
