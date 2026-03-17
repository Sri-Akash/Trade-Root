from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    # App settings
    APP_NAME: str = "TradeRoot API"
    APP_VERSION: str = "0.1.0"
    DEBUG: bool = True
    
    # Database settings
    MONGODB_URL: str = "mongodb://mongo:27017"
    MONGODB_DB_NAME: str = "tradefoot"
    
    # Security settings
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    
    # Location settings
    MAX_RADIUS_KM: float = 10.0
    
    # Trade settings
    MAX_CHAIN_DEPTH: int = 10
    MIN_ROOT_POINTS_FOR_PREMIUM: int = 100
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
