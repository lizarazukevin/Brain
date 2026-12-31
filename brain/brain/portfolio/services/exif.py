"""Reads what we keep from a photo's EXIF."""

from datetime import UTC
from datetime import datetime

from django.utils.text import slugify
from PIL import ExifTags
from PIL import Image

# Raw EXIF model -> display name.
CAMERA_ALIASES = {
    "ILCE-7M4": "Sony A7 IV",
}

TOGGLE_FRACTION_DISPLAY_SECONDS = 0.3
MAX_LATITUDE_DEGREES = 90.0
MAX_LONGITUDE_DEGREES = 180.0


def _text(value) -> str:
    return str(value or "").replace("\x00", "").strip()


def _number(value) -> float | None:
    try:
        number = float(value)
    except TypeError, ValueError, ZeroDivisionError:
        return None
    return round(number, 4) if 0 < number < float("inf") else None


def _camera(make: str, model: str) -> str:
    if model in CAMERA_ALIASES:
        return CAMERA_ALIASES[model]
    brand = make.split(maxsplit=1)[0] if make else ""
    if not model or model.lower().startswith(brand.lower()):
        return model
    return f"{brand.title()} {model}"


def _iso(value) -> int | None:
    if isinstance(value, tuple):
        value = value[0] if value else None
    number = _number(value)
    return int(number) if number else None


def _shutter(seconds: float | None) -> str:
    """Switch from displaying fractions to decimals at 0.3."""
    if not seconds:
        return ""
    return (
        f"1/{round(1 / seconds)}"
        if seconds < TOGGLE_FRACTION_DISPLAY_SECONDS
        else f"{seconds:g}"
    )


def _captured_at(value) -> datetime | None:
    """EXIF has wall-clock time. Store it as UTC so it displays as shot."""
    try:
        return datetime.strptime(_text(value), "%Y:%m:%d %H:%M:%S").replace(tzinfo=UTC)
    except ValueError:
        return None


def _coordinate(dms, ref) -> float | None:
    """Convert EXIF GPS coordinates from DMS to Signed Decimal Degrees."""
    direction = _text(ref)
    if direction in ("N", "S"):
        max_degrees = MAX_LATITUDE_DEGREES
    elif direction in ("E", "W"):
        max_degrees = MAX_LONGITUDE_DEGREES
    else:
        return None

    try:
        degrees, minutes, seconds = (float(v) for v in dms)
    except TypeError, ValueError, ZeroDivisionError:
        return None

    value = degrees + minutes / 60 + seconds / 3600
    if not 0 <= value <= max_degrees:
        return None

    return -value if direction in ("S", "W") else value


def read_metadata(image: Image.Image) -> dict:
    """Keys match Photo's field names."""
    exif = image.getexif()
    shot = exif.get_ifd(ExifTags.IFD.Exif)
    gps = exif.get_ifd(ExifTags.IFD.GPSInfo)
    base, tags = ExifTags.Base, ExifTags.GPS
    camera = _camera(_text(exif.get(base.Make)), _text(exif.get(base.Model)))[:100]

    return {
        "captured_at": _captured_at(shot.get(base.DateTimeOriginal)),
        "camera_label": camera,
        "camera_key": slugify(camera),
        "lens_model": _text(shot.get(base.LensModel))[:100],
        "focal_length_mm": _number(shot.get(base.FocalLength)),
        "aperture": _number(shot.get(base.FNumber)),
        "shutter_speed": _shutter(_number(shot.get(base.ExposureTime))),
        "iso": _iso(shot.get(base.ISOSpeedRatings)),
        "lat": _coordinate(gps.get(tags.GPSLatitude), gps.get(tags.GPSLatitudeRef)),
        "lng": _coordinate(gps.get(tags.GPSLongitude), gps.get(tags.GPSLongitudeRef)),
    }
