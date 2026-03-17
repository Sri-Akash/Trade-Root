from fastapi import APIRouter, HTTPException, status
from typing import List, Optional
from app.models.schemas import Trade, TradeStatus, TradeParticipant
from app.services.matching import trade_matcher
from pydantic import BaseModel

router = APIRouter()


class TradeProposal(BaseModel):
    recipient_id: str
    offering_skill_index: int
    wanted_skill_index: int
    message: Optional[str] = None
    scope_details: Optional[str] = None
    timeline: Optional[str] = None


@router.get("/")
async def get_trades(
    status_filter: Optional[str] = None,
    limit: int = 20,
    skip: int = 0
):
    from app.models.schemas import Trade as TradeDoc
    
    query = {}
    if status_filter:
        query["status"] = status_filter
    
    trades = await TradeDoc.find(query).skip(skip).limit(limit).to_list()
    
    return {
        "trades": [
            {
                "id": str(t.id),
                "participants": t.participants,
                "status": t.status.value,
                "trade_type": t.trade_type,
                "proposed_at": t.proposed_at.isoformat(),
                "root_points_exchanged": t.root_points_exchanged
            }
            for t in trades
        ],
        "total": len(trades)
    }


@router.post("/propose")
async def propose_trade(proposal: TradeProposal):
    # This would require auth middleware to get current user
    # For now, placeholder implementation
    
    return {
        "message": "Trade proposal created",
        "status": "pending_implementation"
    }


@router.post("/{trade_id}/confirm")
async def confirm_trade(trade_id: str):
    from app.models.schemas import Trade as TradeDoc
    from beanie import PydanticObjectId
    
    try:
        trade = await TradeDoc.get(PydanticObjectId(trade_id))
    except:
        raise HTTPException(status_code=404, detail="Trade not found")
    
    if not trade:
        raise HTTPException(status_code=404, detail="Trade not found")
    
    if trade.status != TradeStatus.PROPOSED:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Trade must be in proposed status to confirm"
        )
    
    # Update participant confirmation
    # In real implementation, would identify user from auth token
    trade.status = TradeStatus.CONFIRMED
    await trade.save()
    
    return {"message": "Trade confirmed", "status": trade.status.value}


@router.post("/{trade_id}/complete")
async def complete_trade(trade_id: str, rating: int = 5, review: Optional[str] = None):
    from app.models.schemas import Trade as TradeDoc, RootPointsTransaction
    from beanie import PydanticObjectId
    
    try:
        trade = await TradeDoc.get(PydanticObjectId(trade_id))
    except:
        raise HTTPException(status_code=404, detail="Trade not found")
    
    if not trade:
        raise HTTPException(status_code=404, detail="Trade not found")
    
    if trade.status not in [TradeStatus.CONFIRMED, TradeStatus.IN_PROGRESS]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Trade must be confirmed or in-progress to complete"
        )
    
    trade.status = TradeStatus.COMPLETED
    await trade.save()
    
    # Award root points to all participants
    for participant in trade.participants:
        transaction = RootPointsTransaction(
            user_id=participant.user_id,
            amount=10,  # Base points for completing trade
            reason="Completed trade",
            trade_id=trade_id
        )
        await transaction.insert()
        
        # Update user's root points
        from app.models.schemas import User as UserDoc
        user = await UserDoc.get(PydanticObjectId(participant.user_id))
        if user:
            user.root_points += 10
            await user.save()
    
    return {
        "message": "Trade completed",
        "root_points_awarded": 10
    }


@router.post("/{trade_id}/cancel")
async def cancel_trade(trade_id: str):
    from app.models.schemas import Trade as TradeDoc
    from beanie import PydanticObjectId
    
    try:
        trade = await TradeDoc.get(PydanticObjectId(trade_id))
    except:
        raise HTTPException(status_code=404, detail="Trade not found")
    
    if not trade:
        raise HTTPException(status_code=404, detail="Trade not found")
    
    trade.status = TradeStatus.CANCELLED
    await trade.save()
    
    return {"message": "Trade cancelled"}


@router.post("/{trade_id}/dispute")
async def dispute_trade(trade_id: str, reason: str, description: str):
    from app.models.schemas import Dispute as DisputeDoc, DisputeStatus
    from beanie import PydanticObjectId
    
    try:
        trade = await TradeDoc.get(PydanticObjectId(trade_id))
    except:
        raise HTTPException(status_code=404, detail="Trade not found")
    
    if not trade:
        raise HTTPException(status_code=404, detail="Trade not found")
    
    # Create dispute
    dispute = DisputeDoc(
        trade_id=trade_id,
        raised_by="user_id_from_auth",  # Would come from auth
        reason=reason,
        description=description,
        status=DisputeStatus.PENDING
    )
    await dispute.insert()
    
    # Update trade status
    trade.status = TradeStatus.DISPUTED
    await trade.save()
    
    return {
        "message": "Dispute raised",
        "dispute_id": str(dispute.id)
    }
