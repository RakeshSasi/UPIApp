from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.payment_link import PaymentLink
from app.schemas.payment import NotificationRequest, NotificationResponse

router = APIRouter(prefix="/notifications", tags=["notifications"])


@router.post("/send", response_model=NotificationResponse)
def send_notification(req: NotificationRequest, db: Session = Depends(get_db)):
    payment = db.query(PaymentLink).filter(PaymentLink.id == req.payment_id).first()
    if not payment:
        raise HTTPException(status_code=404, detail="Payment not found")

    # Simulated notification sending
    channel_messages = {
        "sms": f"SMS sent to {req.recipient} with payment link for ₹{payment.amount:.2f}",
        "whatsapp": f"WhatsApp message sent to {req.recipient} with payment link for ₹{payment.amount:.2f}",
        "email": f"Email sent to {req.recipient} with payment link for ₹{payment.amount:.2f}",
    }

    return NotificationResponse(
        success=True,
        message=channel_messages.get(req.channel, "Notification sent"),
    )
