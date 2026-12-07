from django.shortcuts import get_object_or_404

from brain.portfolio.api.router import router
from brain.portfolio.api.schemas import WorkExperienceSchema
from brain.portfolio.models import WorkExperience


def experiences():
    return WorkExperience.objects.prefetch_related("skills", "links", "media", "files")


router.get("/work-experience/", response=list[WorkExperienceSchema], auth=None)


def list_work_experience(request):
    return experiences().visible()


@router.get("/work-experience/{slug}/", response=WorkExperienceSchema, auth=None)
def get_work_experience(request, slug: str):
    return get_object_or_404(experiences().visible(), slug=slug)
