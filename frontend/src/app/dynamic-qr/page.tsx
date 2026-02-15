"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DynamicQRForm from "@/components/DynamicQRForm";
import QRCodeDisplay from "@/components/QRCodeDisplay";
import { apiPost } from "@/lib/api";
import type { PaymentFormValues } from "@/lib/validators";

interface QRCodeResponse {
  id: string;
  upi_url: string;
  qr_code_base64: string;
  transaction_ref: string;
  status: string;
  expires_at: string | null;
}

export default function DynamicQRPage() {
  const [result, setResult] = useState<QRCodeResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: PaymentFormValues) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const body = {
        vpa: values.vpa,
        payee_name: values.payee_name,
        amount: values.amount,
        transaction_note: values.transaction_note || undefined,
        customer_mobile: values.customer_mobile || undefined,
        customer_email: values.customer_email || undefined,
        expires_at: values.expires_at || undefined,
        type: "QR",
      };

      const data = await apiPost<QRCodeResponse>(
        "/payments/generate-qr",
        body
      );
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Generate Dynamic QR</CardTitle>
        </CardHeader>
        <CardContent>
          <DynamicQRForm onSubmit={handleSubmit} isLoading={isLoading} />
        </CardContent>
      </Card>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      {result && (
        <QRCodeDisplay
          qrCodeBase64={result.qr_code_base64}
          upiUrl={result.upi_url}
          transactionRef={result.transaction_ref}
        />
      )}
    </div>
  );
}
