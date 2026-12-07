from datetime import date

from brain.portfolio.api.schemas.shared import AttachmentsSchema
from brain.portfolio.api.schemas.shared import PublishableSchema
from brain.portfolio.api.schemas.shared import SkillSchema
from brain.portfolio.models.education import DegreeLevels


class EducationSchema(PublishableSchema, AttachmentsSchema):
    id: int
    institution: str
    location: str
    degree_level: DegreeLevels
    degree_title: str
    major: str
    minor: str
    start_date: date
    end_date: date | None
    gpa: float | None
    order: int
    description: str
    logo_url: str
    skills: list[SkillSchema]
