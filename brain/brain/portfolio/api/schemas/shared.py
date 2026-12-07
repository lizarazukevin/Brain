from ninja import Schema

from brain.portfolio.models.shared import Status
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


class FileSchema(Schema):
    title: str
    file: str


class AttachmentsSchema(Schema):
    links: list[LinkSchema]
    media: list[MediaSchema]
    files: list[FileSchema]


class PublishableSchema(Schema):
    slug: str
    status: Status
