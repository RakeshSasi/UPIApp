import uuid
from datetime import datetime, timezone

from sqlalchemy import Column, DateTime, Float, String, Text

from app.database import Base


class PaymentLink(Base):
    __tablename__ = "payment_links"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    vpa = Column(String, nullable=False)
    payee_name = Column(String, nullable=False)
    amount = Column(Float, nullable=False)
    currency = Column(String, default="INR")
    transaction_note = Column(Text, nullable=True)
    transaction_ref = Column(String, nullable=False, unique=True)
    customer_email = Column(String, nullable=True)
    customer_mobile = Column(String, nullable=True)
    upi_url = Column(Text, nullable=False)
    type = Column(String, nullable=False)  # "LINK" or "QR"
    status = Column(String, default="ACTIVE")  # "ACTIVE", "EXPIRED", "PAID"
    expires_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
