from datetime import date

from brain.portfolio.api.schemas.shared import AttachmentsSchema
from brain.portfolio.api.schemas.shared import PublishableSchema
from brain.portfolio.api.schemas.shared import SkillSchema


class ProjectSchema(PublishableSchema, AttachmentsSchema):
    id: int
    name: str
    start_date: date
    end_date: date | None
    objective: str
    description: str
    logo_url: str
    order: int
    skills: list[SkillSchema]
