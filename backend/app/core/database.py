from beanie import init_beanie
from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings
from app.models.schemas import User, Trade, Dispute, TradeCircle, RootPointsTransaction


async def init_db():
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    await init_beanie(
        database=client[settings.MONGODB_DB_NAME],
        document_models=[User, Trade, Dispute, TradeCircle, RootPointsTransaction]
    )
    return client
