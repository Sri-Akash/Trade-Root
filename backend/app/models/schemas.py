from beanie import Document, Indexed
from pydantic import Field, BaseModel
from typing import List, Optional, Literal, Tuple
from datetime import datetime
from enum import Enum


class SkillCategory(str, Enum):
    HOME_REPAIR = "home-repair"
    TUTORING = "tutoring"
    COOKING = "cooking"
    TECH = "tech"
    CREATIVE = "creative"
    OUTDOOR = "outdoor"
    WELLNESS = "wellness"
    TRANSPORT = "transport"
    OTHER = "other"


class SkillLevel(str, Enum):
    BEGINNER = "beginner"
    INTERMEDIATE = "intermediate"
    ADVANCED = "advanced"
    EXPERT = "expert"


class Location(BaseModel):
    type: str = "Point"
    coordinates: Tuple[float, float]  # [longitude, latitude]
    address: str
    radius: float = 10.0  # in km, max 10


class Skill(BaseModel):
    name: str
    category: SkillCategory
    description: str
    level: SkillLevel
    estimated_hours: float


class User(Document):
    username: Indexed(str, unique=True)
    email: Indexed(str, unique=True)
    hashed_password: str
    location: Location
    root_points: int = 0
    reputation: float = 5.0  # Start with neutral reputation
    skills_offered: List[Skill] = []
    skills_wanted: List[Skill] = []
    trade_circles: List[str] = []  # Circle IDs
    is_verified: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "users"
        indexes = [
            [("location.coordinates", "2dsphere")],
            [("root_points", -1)],
            [("reputation", -1)],
        ]


class TradeStatus(str, Enum):
    PROPOSED = "proposed"
    CONFIRMED = "confirmed"
    IN_PROGRESS = "in-progress"
    COMPLETED = "completed"
    DISPUTED = "disputed"
    CANCELLED = "cancelled"


class TradeParticipant(BaseModel):
    user_id: str
    username: str
    offering: Skill
    receiving: Skill
    confirmed: bool = False
    completed: bool = False
    rating: Optional[int] = None
    review: Optional[str] = None


class Trade(Document):
    participants: List[TradeParticipant]
    status: TradeStatus = TradeStatus.PROPOSED
    trade_type: Literal["direct", "chain"] = "direct"
    chain_order: Optional[List[str]] = None  # User IDs in order for chain trades
    proposed_by: str
    message: Optional[str] = None
    scope_details: Optional[str] = None
    timeline: Optional[str] = None
    root_points_exchanged: int = 0
    proposed_at: datetime = Field(default_factory=datetime.utcnow)
    started_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "trades"
        indexes = [
            [("status", 1)],
            [("participants.user_id", 1)],
            [("proposed_by", 1)],
            [("proposed_at", -1)],
        ]


class DisputeStatus(str, Enum):
    PENDING = "pending"
    UNDER_REVIEW = "under-review"
    RESOLVED = "resolved"


class Dispute(Document):
    trade_id: str
    raised_by: str
    reason: str
    description: str
    status: DisputeStatus = DisputeStatus.PENDING
    arbitrators: List[str] = []  # High-reputation users
    resolution: Optional[str] = None
    resolved_by: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    resolved_at: Optional[datetime] = None

    class Settings:
        name = "disputes"
        indexes = [
            [("trade_id", 1)],
            [("status", 1)],
            [("raised_by", 1)],
        ]


class TradeCircle(Document):
    name: str
    description: str
    members: List[str]  # User IDs
    created_by: str
    is_private: bool = True
    rules: List[str] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "trade_circles"
        indexes = [
            [("created_by", 1)],
            [("members", 1)],
        ]


class RootPointsTransaction(Document):
    user_id: str
    amount: int  # Can be positive or negative
    reason: str
    trade_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "root_points_transactions"
        indexes = [
            [("user_id", 1)],
            [("trade_id", 1)],
            [("created_at", -1)],
        ]
