from ninja import Schema

from brain.portfolio.models.shared import Status
from brain.portfolio.models.shared.attachments import File
from brain.portfolio.models.shared.attachments import Media
from brain.portfolio.models.shared.attachments.link import LinkType


def absolute_url(context, file) -> str | None:
    return context["request"].build_absolute_uri(file.url) if file else None


class SkillSchema(Schema):
    id: int
    name: str
    category: str


class LinkSchema(Schema):
    title: str
    url: str
    kind: LinkType


class MediaSchema(Schema):
    image: str
    caption: str

    @staticmethod
    def resolve_image(obj: Media, context):
        return absolute_url(context, obj.image)


class FileSchema(Schema):
    title: str
    file: str

    @staticmethod
    def resolve_file(obj: File, context):
        return absolute_url(context, obj.file)


class AttachmentsSchema(Schema):
    links: list[LinkSchema]
    media: list[MediaSchema]
    files: list[FileSchema]


class PublishableSchema(Schema):
    url: str
    slug: str
    status: Status
