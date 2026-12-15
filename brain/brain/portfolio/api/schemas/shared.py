from ninja import Schema

from brain.portfolio.models.shared import Status
from brain.portfolio.models.shared.attachments import File
from brain.portfolio.models.shared.attachments import Media
from brain.portfolio.models.shared.attachments.link import LinkType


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
        if obj.image:
            request = context["request"]
            return request.build_absolute_uri(obj.image.url)
        return None


class FileSchema(Schema):
    title: str
    file: str

    @staticmethod
    def resolve_file(obj: File, context):
        if obj.file:
            request = context["request"]
            return request.build_absolute_uri(obj.file.url)
        return None


class AttachmentsSchema(Schema):
    links: list[LinkSchema]
    media: list[MediaSchema]
    files: list[FileSchema]


class PublishableSchema(Schema):
    url: str
    slug: str
    status: Status
