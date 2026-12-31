from datetime import datetime

from ninja import Schema

from .shared import absolute_url


class PhotoSchema(Schema):
    id: int
    name: str
    caption: str
    captured_at: datetime
    location: str
    width: int
    height: int
    large: str
    thumb: str
    camera_label: str
    lens_model: str
    focal_length_mm: float | None
    aperture: float | None
    shutter_speed: str
    iso: int | None

    @staticmethod
    def resolve_large(obj, context):
        return absolute_url(context, obj.large)

    @staticmethod
    def resolve_thumb(obj, context):
        return absolute_url(context, obj.thumb)
