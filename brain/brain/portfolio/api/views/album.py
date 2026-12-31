from django.shortcuts import get_object_or_404

from brain.portfolio.api.router import router
from brain.portfolio.api.schemas import AlbumDetailSchema
from brain.portfolio.api.schemas import AlbumSchema
from brain.portfolio.models import Album


@router.get("/gallery/albums/", response=list[AlbumSchema], auth=None)
def list_albums(request):
    return Album.objects.listed()


@router.get("/gallery/albums/{slug}/", response=AlbumDetailSchema, auth=None)
def get_album(request, slug: str):
    return get_object_or_404(Album.objects.listed(), slug=slug)
