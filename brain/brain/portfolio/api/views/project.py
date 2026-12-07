from django.shortcuts import get_object_or_404

from brain.portfolio.api.router import router
from brain.portfolio.api.schemas import ProjectSchema
from brain.portfolio.models import Project


def projects():
    return Project.objects.prefetch_related("skills", "links", "media", "files")


@router.get("/projects/", response=list[ProjectSchema], auth=None)
def list_projects(request):
    return projects().visible()


@router.get("/projects/{slug}/", response=ProjectSchema, auth=None)
def get_project(request, slug: str):
    return get_object_or_404(projects().visible(), slug=slug)
