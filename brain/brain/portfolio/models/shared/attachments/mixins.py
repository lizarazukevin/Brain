from django.contrib.contenttypes.fields import GenericRelation
from django.db import models

from .file import File
from .link import Link
from .media import Media


class HasAttachments(models.Model):
    """
    Add this to any model that should have links, pictures, and files:

        class Project(HasAttachments, models.Model): ...

    That gives you project.links, project.media, and project.files.
    """

    links = GenericRelation(Link)
    media = GenericRelation(Media)
    files = GenericRelation(File)

    class Meta:
        abstract = True
