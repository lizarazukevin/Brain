from datetime import date

from brain.portfolio.api.schemas.shared import PublishableSchema


class BlogSchema(PublishableSchema):
    id: int
    title: str
    created_at: date
    content: str
