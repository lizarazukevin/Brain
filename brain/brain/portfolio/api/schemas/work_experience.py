from datetime import date

from ninja import Schema

from brain.portfolio.api.schemas.shared import AttachmentsSchema
from brain.portfolio.api.schemas.shared import PublishableSchema
from brain.portfolio.api.schemas.shared import SkillSchema
from brain.portfolio.models.shared import Status
from brain.portfolio.models.work_experience import EmploymentType


class WorkExperienceSchema(PublishableSchema, AttachmentsSchema):
    id: int
    company: str
    location: str
    role: str
    employment_type: EmploymentType
    start_date: date
    end_date: date | None
    objective: str
    description: str
    logo_url: str
    order: int
    skills: list[SkillSchema]


class WorkExperienceCreateSchema(Schema):
    slug: str
    status: Status = Status.DRAFT
    company: str
    location: str = ""
    role: str
    start_date: date
    end_date: date | None = None
    objective: str = ""
    description: str = ""
    order: int = 0
    skill_ids: list[int] = []


class WorkExperienceUpdateSchema(Schema):
    slug: str | None = None
    status: Status | None = None
    company: str | None = None
    location: str | None = None
    role: str | None = None
    start_date: date | None = None
    end_date: date | None = None
    objective: str | None = None
    description: str | None = None
    order: int | None = None
    skill_ids: list[int] | None = None
