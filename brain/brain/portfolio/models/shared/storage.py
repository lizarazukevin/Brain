from functools import partial

from django.conf import settings
from django.core.files.storage import default_storage
from django.core.files.storage import storages
from django.db import models
from django.db import transaction


def gallery_storage():
    """Return dedicated gallery storage when configured, otherwise default."""
    return storages["gallery"] if "gallery" in settings.STORAGES else default_storage


def gallery_image(label, **kwargs):
    """Build an ImageField using the gallery storage backend."""
    return models.ImageField(
        label,
        upload_to="gallery/",
        storage=gallery_storage,
        max_length=200,
        **kwargs,
    )


def delete_on_commit(*files):
    """Schedule stored-file deletion after the database transaction commits."""
    for file in files:
        if file:
            transaction.on_commit(partial(file.storage.delete, file.name))
