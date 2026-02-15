import base64
import io
import uuid
from datetime import datetime, timezone
from typing import Optional
from urllib.parse import quote_plus

import qrcode
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.models.payment_link import PaymentLink
from app.schemas.payment import (
    ExpiryCheckResponse,
    GeneratePaymentRequest,
    PaymentDetailResponse,
    PaymentLinkResponse,
    QRCodeResponse,
)

router = APIRouter(prefix="/payments", tags=["payments"])


def build_upi_url(
    vpa: str,
    payee_name: str,
    amount: float,
    transaction_ref: str,
    transaction_note: Optional[str] = None,
) -> str:
    params = {
        "pa": vpa,
        "pn": payee_name,
        "am": f"{amount:.2f}",
        "cu": "INR",
        "tr": transaction_ref,
    }
    if transaction_note:
        params["tn"] = transaction_note

    query = "&".join(f"{k}={quote_plus(str(v))}" for k, v in params.items())
    return f"upi://pay?{query}"


def generate_qr_base64(data: str) -> str:
    qr = qrcode.QRCode(version=1, box_size=10, border=4)
    qr.add_data(data)
    qr.make(fit=True)
    img = qr.make_image(fill_color="black", back_color="white")
    buffer = io.BytesIO()
    img.save(buffer, format="PNG")
    buffer.seek(0)
    b64 = base64.b64encode(buffer.getvalue()).decode("utf-8")
    return f"data:image/png;base64,{b64}"


def check_and_update_expiry(payment: PaymentLink, db: Session) -> None:
    if (
        payment.status == "ACTIVE"
        and payment.expires_at
        and payment.expires_at.replace(tzinfo=timezone.utc) < datetime.now(timezone.utc)
    ):
        payment.status = "EXPIRED"
        db.commit()


@router.post("/generate", response_model=PaymentLinkResponse)
def generate_payment_link(req: GeneratePaymentRequest, db: Session = Depends(get_db)):
    payment_id = str(uuid.uuid4())
    txn_ref = f"TXN-{payment_id[:8]}"

    upi_url = build_upi_url(
        vpa=req.vpa,
        payee_name=req.payee_name,
        amount=req.amount,
        transaction_ref=txn_ref,
        transaction_note=req.transaction_note,
    )

    payment = PaymentLink(
        id=payment_id,
        vpa=req.vpa,
        payee_name=req.payee_name,
        amount=req.amount,
        currency="INR",
        transaction_note=req.transaction_note,
        transaction_ref=txn_ref,
        customer_email=req.customer_email,
        customer_mobile=req.customer_mobile,
        upi_url=upi_url,
        type=req.type,
        status="ACTIVE",
        expires_at=req.expires_at,
    )
    db.add(payment)
    db.commit()
    db.refresh(payment)

    short_link = f"{settings.FRONTEND_BASE_URL}/pay/{payment_id}"

    return PaymentLinkResponse(
        id=payment.id,
        upi_url=payment.upi_url,
        short_link=short_link,
        transaction_ref=payment.transaction_ref,
        status=payment.status,
        expires_at=payment.expires_at,
        created_at=payment.created_at,
    )


@router.post("/generate-qr", response_model=QRCodeResponse)
def generate_qr(req: GeneratePaymentRequest, db: Session = Depends(get_db)):
    req.type = "QR"
    payment_id = str(uuid.uuid4())
    txn_ref = f"TXN-{payment_id[:8]}"

    upi_url = build_upi_url(
        vpa=req.vpa,
        payee_name=req.payee_name,
        amount=req.amount,
        transaction_ref=txn_ref,
        transaction_note=req.transaction_note,
    )

    qr_base64 = generate_qr_base64(upi_url)

    payment = PaymentLink(
        id=payment_id,
        vpa=req.vpa,
        payee_name=req.payee_name,
        amount=req.amount,
        currency="INR",
        transaction_note=req.transaction_note,
        transaction_ref=txn_ref,
        customer_email=req.customer_email,
        customer_mobile=req.customer_mobile,
        upi_url=upi_url,
        type="QR",
        status="ACTIVE",
        expires_at=req.expires_at,
    )
    db.add(payment)
    db.commit()
    db.refresh(payment)

    return QRCodeResponse(
        id=payment.id,
        upi_url=payment.upi_url,
        qr_code_base64=qr_base64,
        transaction_ref=payment.transaction_ref,
        status=payment.status,
        expires_at=payment.expires_at,
        created_at=payment.created_at,
    )


@router.get("/{payment_id}", response_model=PaymentDetailResponse)
def get_payment(payment_id: str, db: Session = Depends(get_db)):
    payment = db.query(PaymentLink).filter(PaymentLink.id == payment_id).first()
    if not payment:
        raise HTTPException(status_code=404, detail="Payment not found")

    check_and_update_expiry(payment, db)
    return payment


@router.get("/{payment_id}/check-expiry", response_model=ExpiryCheckResponse)
def check_expiry(payment_id: str, db: Session = Depends(get_db)):
    payment = db.query(PaymentLink).filter(PaymentLink.id == payment_id).first()
    if not payment:
        raise HTTPException(status_code=404, detail="Payment not found")

    check_and_update_expiry(payment, db)

    is_valid = payment.status == "ACTIVE"
    return ExpiryCheckResponse(
        id=payment.id,
        is_valid=is_valid,
        status=payment.status,
        upi_url=payment.upi_url if is_valid else None,
    )


@router.get("/", response_model=list[PaymentDetailResponse])
def get_payment_history(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    payments = (
        db.query(PaymentLink)
        .order_by(PaymentLink.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )
    for p in payments:
        check_and_update_expiry(p, db)
    return payments
