from django.shortcuts import get_object_or_404

from brain.portfolio.api.router import router
from brain.portfolio.api.schemas import BlogSchema
from brain.portfolio.models import Blog


@router.get("/blogs/", response=list[BlogSchema], auth=None)
def list_blogs(request) -> list[BlogSchema]:
    return Blog.objects.visible()


@router.get("/blogs/{slug}/", response=BlogSchema, auth=None)
def get_blog(request, slug: str) -> BlogSchema:
    return get_object_or_404(Blog.objects.visible(), slug=slug)
