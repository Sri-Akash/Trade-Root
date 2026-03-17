from fastapi import APIRouter, Depends, HTTPException, status
from typing import List, Optional
from beanie import PydanticObjectId
from app.models.schemas import User, Trade, Dispute, TradeCircle
from app.core.security import get_password_hash, create_access_token, verify_password
from app.core.database import init_db
from pydantic import BaseModel, EmailStr

router = APIRouter()


class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str
    location_coords: List[float]  # [longitude, latitude]
    location_address: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


@router.post("/register", response_model=dict)
async def register(user_data: UserCreate):
    from app.models.schemas import User as UserDoc
    
    # Check if user exists
    existing_user = await UserDoc.find_one(
        (UserDoc.username == user_data.username) | 
        (UserDoc.email == user_data.email)
    )
    
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username or email already registered"
        )
    
    # Create user document
    from app.models.schemas import Location
    user = UserDoc(
        username=user_data.username,
        email=user_data.email,
        hashed_password=get_password_hash(user_data.password),
        location=Location(
            coordinates=(user_data.location_coords[0], user_data.location_coords[1]),
            address=user_data.location_address,
            radius=10.0
        ),
        root_points=50,  # Starting bonus
        reputation=5.0
    )
    
    await user.insert()
    
    access_token = create_access_token(data={"sub": str(user.id)})
    
    return {
        "message": "User created successfully",
        "user_id": str(user.id),
        "access_token": access_token,
        "token_type": "bearer"
    }


@router.post("/login", response_model=Token)
async def login(login_data: UserLogin):
    from app.models.schemas import User as UserDoc
    
    user = await UserDoc.find_one(UserDoc.email == login_data.email)
    
    if not user or not verify_password(login_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(data={"sub": str(user.id)})
    
    return {"access_token": access_token, "token_type": "bearer"}


@router.get("/me", response_model=dict)
async def get_current_user_profile():
    # This would use dependency injection for auth
    # For now, return placeholder
    return {"message": "Profile endpoint - implement auth middleware"}


@router.get("/nearby")
async def get_nearby_users(
    lat: float,
    lng: float,
    radius: float = 10.0
):
    from app.models.schemas import User as UserDoc
    
    if radius > 10.0:
        radius = 10.0  # Enforce max radius
    
    # GeoSpatial query
    users = await UserDoc.find(
        {
            "location.coordinates": {
                "$geoWithin": {
                    "$centerSphere": [[lng, lat], radius / 6371]
                }
            }
        }
    ).to_list()
    
    return {
        "users": [
            {
                "id": str(u.id),
                "username": u.username,
                "reputation": u.reputation,
                "root_points": u.root_points,
                "skills_offered_count": len(u.skills_offered),
                "skills_wanted_count": len(u.skills_wanted),
            }
            for u in users
        ],
        "count": len(users)
    }
