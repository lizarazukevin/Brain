"""
Image normalization and encoding.

Normalize uploads to orientation-corrected sRGB pixels, then generate
optimized copies without carrying embedded metadata into stored images.
"""

import contextlib
import hashlib
import io

from django.core.files.base import ContentFile
from PIL import Image
from PIL import ImageCms
from PIL import ImageOps
from pillow_heif import register_heif_opener

# Register HEIC/HEIF support so Pillow can open images from Apple devices.
register_heif_opener()


def clean(image: Image.Image) -> Image.Image:
    """Correct orientation, convert to sRGB, and strip embedded metadata."""

    # Apply the EXIF orientation so pixels are physically upright before
    # EXIF metadata is discarded.
    image = ImageOps.exif_transpose(image) or image

    # Read the embedded color profile, if available, before stripping metadata.
    icc = image.info.get("icc_profile")

    if icc and image.mode in ("RGB", "CMYK"):
        # Convert from the embedded source color space (e.g. Adobe RGB)
        # into sRGB so colors display consistently across web browsers.
        # If the profile is invalid or conversion fails, retain the original
        # pixels and fall back to the RGB conversion below.
        with contextlib.suppress(ImageCms.PyCMSError):
            converted = ImageCms.profileToProfile(
                image,
                ImageCms.ImageCmsProfile(io.BytesIO(icc)),
                ImageCms.createProfile("sRGB"),
                outputMode="RGB",
            )
            if converted is not None:
                image = converted
    image = image.convert("RGB")
    image.info = {}
    return image


def load(upload) -> Image.Image:
    """Open an uploaded image and return its normalized pixel data."""

    # Keep the source file open while decoding and cleaning it.
    with Image.open(upload) as source:
        return clean(source)


def encode(image: Image.Image, suffix: str, edge: int | None = None, fmt="WEBP"):
    """Encode a copy using a content-derived filename for long-term caching."""

    # Work on a copy so generating one variant doesn't modify the source image.
    copy = image.copy()

    if edge:
        # Preserve aspect ratio while limiting the longest edge.
        # Images smaller than the requested dimensions are not enlarged.
        copy.thumbnail((edge, edge), Image.Resampling.LANCZOS)

    # Encode in memory rather than writing an intermediate file to disk.
    buffer = io.BytesIO()
    copy.save(buffer, fmt, quality=92 if fmt == "JPEG" else 82)
    data = buffer.getvalue()

    extension = "jpg" if fmt == "JPEG" else "webp"

    # Content-derived filenames allow immutable, long-lived caching:
    # identical encoded image data produces the same filename.
    digest = hashlib.sha256(data).hexdigest()[:16]
    return ContentFile(data, name=f"{digest}-{suffix}.{extension}")
