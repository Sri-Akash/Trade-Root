from fastapi import APIRouter, HTTPException
from typing import List
from app.services.matching import trade_matcher

router = APIRouter()


@router.get("/{user_id}")
async def find_matches(user_id: str):
    """Find direct and chain trade matches for a user"""
    from app.models.schemas import User as UserDoc
    from beanie import PydanticObjectId
    
    try:
        user = await UserDoc.get(PydanticObjectId(user_id))
    except:
        raise HTTPException(status_code=404, detail="User not found")
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Find nearby users within 10km radius
    nearby_users = await UserDoc.find(
        {
            "location.coordinates": {
                "$geoWithin": {
                    "$centerSphere": [
                        list(user.location.coordinates),
                        10.0 / 6371  # Convert km to radians
                    ]
                }
            },
            "_id": {"$ne": user.id}
        }
    ).to_list(limit=100)
    
    # Find direct matches
    direct_matches = await trade_matcher.find_direct_matches(user, nearby_users)
    
    # Find chain trades
    chain_matches = await trade_matcher.find_chain_trades(user, nearby_users)
    
    return {
        "user_id": user_id,
        "direct_matches": direct_matches[:20],  # Limit results
        "chain_matches": chain_matches[:10],
        "total_direct": len(direct_matches),
        "total_chains": len(chain_matches)
    }


@router.get("/{user_id}/chains")
async def find_chain_trades(user_id: str, max_depth: int = 5):
    """Specifically find multi-party chain trades"""
    from app.models.schemas import User as UserDoc
    from beanie import PydanticObjectId
    
    if max_depth > 10:
        max_depth = 10  # Enforce max depth
    
    try:
        user = await UserDoc.get(PydanticObjectId(user_id))
    except:
        raise HTTPException(status_code=404, detail="User not found")
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Find nearby users
    nearby_users = await UserDoc.find(
        {
            "location.coordinates": {
                "$geoWithin": {
                    "$centerSphere": [
                        list(user.location.coordinates),
                        10.0 / 6371
                    ]
                }
            },
            "_id": {"$ne": user.id}
        }
    ).to_list(limit=100)
    
    # Find chain trades
    chains = await trade_matcher.find_chain_trades(user, nearby_users)
    
    # Filter by max depth
    filtered_chains = [c for c in chains if c["chain_length"] <= max_depth]
    
    return {
        "user_id": user_id,
        "chain_trades": filtered_chains,
        "total": len(filtered_chains)
    }
