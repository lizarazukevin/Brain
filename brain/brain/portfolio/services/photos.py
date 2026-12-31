from PIL import Image

from brain.portfolio.models.photo import Photo

from .exif import read_metadata
from .geocoding import reverse_geocode
from .images import clean
from .images import encode

LARGE_EDGE = 2000
THUMB_EDGE = 400


def add_photo(album, upload) -> Photo:
    """
    Create a Photo with processed image variants and extracted metadata.

    Extract metadata before cleaning the image, since clean() removes
    embedded EXIF information from the image before storage.
    """

    with Image.open(upload) as source:
        # Extract metadata before clean() strips EXIF information.
        metadata = read_metadata(source)
        image = clean(source)

    # GPS coordinates can be resolved into human-readable location fields.
    # Skip the external geocoding request when coordinates are unavailable.
    if metadata["lat"] is not None and metadata["lng"] is not None:
        metadata.update(reverse_geocode(metadata["lat"], metadata["lng"]))

    # Create the database record and save its image files through their
    # respective Django ImageFields and configured storage backend.
    return Photo.objects.create(
        album=album,
        width=image.width,
        height=image.height,
        original=encode(image, "full", fmt="JPEG"),
        large=encode(image, "large", LARGE_EDGE),
        thumb=encode(image, "thumb", THUMB_EDGE),
        **metadata,
    )
