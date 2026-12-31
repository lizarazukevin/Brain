from datetime import datetime

from .photo import PhotoSchema
from .shared import PublishableSchema
from .shared import absolute_url


class AlbumSchema(PublishableSchema):
    title: str
    description: str
    cover: str
    photo_count: int
    started_at: datetime
    ended_at: datetime

    @staticmethod
    def resolve_cover(obj, context):
        return absolute_url(context, obj.cover_image)


class AlbumDetailSchema(AlbumSchema):
    photos: list[PhotoSchema]

    @staticmethod
    def resolve_photos(obj):
        return obj.visible_photos
