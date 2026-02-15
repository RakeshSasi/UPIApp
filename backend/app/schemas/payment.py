from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class GeneratePaymentRequest(BaseModel):
    vpa: str = Field(..., min_length=3, description="Payee UPI ID")
    payee_name: str = Field(..., min_length=1, description="Business/payee name")
    amount: float = Field(..., gt=0, description="Amount in INR")
    transaction_note: Optional[str] = None
    customer_email: Optional[str] = None
    customer_mobile: Optional[str] = None
    expires_at: Optional[datetime] = None
    type: str = Field(default="LINK", pattern="^(LINK|QR)$")


class PaymentLinkResponse(BaseModel):
    id: str
    upi_url: str
    short_link: str
    transaction_ref: str
    status: str
    expires_at: Optional[datetime]
    created_at: Optional[datetime]

    class Config:
        from_attributes = True


class QRCodeResponse(BaseModel):
    id: str
    upi_url: str
    qr_code_base64: str
    transaction_ref: str
    status: str
    expires_at: Optional[datetime]
    created_at: Optional[datetime]

    class Config:
        from_attributes = True


class PaymentDetailResponse(BaseModel):
    id: str
    vpa: str
    payee_name: str
    amount: float
    currency: str
    transaction_note: Optional[str]
    transaction_ref: str
    customer_email: Optional[str]
    customer_mobile: Optional[str]
    upi_url: str
    type: str
    status: str
    expires_at: Optional[datetime]
    created_at: Optional[datetime]

    class Config:
        from_attributes = True


class ExpiryCheckResponse(BaseModel):
    id: str
    is_valid: bool
    status: str
    upi_url: Optional[str] = None


class NotificationRequest(BaseModel):
    payment_id: str
    channel: str = Field(..., pattern="^(sms|whatsapp|email)$")
    recipient: str


class NotificationResponse(BaseModel):
    success: bool
    message: str
