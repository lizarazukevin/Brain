from django.shortcuts import get_object_or_404

from brain.portfolio.api.router import router
from brain.portfolio.api.schemas import EducationSchema
from brain.portfolio.models import Education


def educations():
    return Education.objects.prefetch_related("skills", "links", "media", "files")


@router.get("/education/", response=list[EducationSchema], auth=None)
def list_education(request):
    return educations().visible()


@router.get("/education/{slug}/", response=EducationSchema, auth=None)
def get_education(request, slug: str):
    return get_object_or_404(educations().visible(), slug=slug)
