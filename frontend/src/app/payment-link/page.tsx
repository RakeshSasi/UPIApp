"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PaymentLinkForm from "@/components/PaymentLinkForm";
import LinkResultCard from "@/components/LinkResultCard";
import { apiPost } from "@/lib/api";
import type { PaymentFormValues } from "@/lib/validators";

interface PaymentLinkResponse {
  id: string;
  upi_url: string;
  short_link: string;
  transaction_ref: string;
  status: string;
  expires_at: string | null;
}

export default function PaymentLinkPage() {
  const [result, setResult] = useState<PaymentLinkResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customerMobile, setCustomerMobile] = useState<string>("");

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
        type: "LINK",
      };

      const data = await apiPost<PaymentLinkResponse>(
        "/payments/generate",
        body
      );
      setResult(data);
      setCustomerMobile(values.customer_mobile || "");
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
          <CardTitle className="text-xl">Generate UPI Payment Link</CardTitle>
        </CardHeader>
        <CardContent>
          <PaymentLinkForm
            onSubmit={handleSubmit}
            isLoading={isLoading}
            submitLabel="Generate Payment Link"
          />
        </CardContent>
      </Card>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      {result && (
        <LinkResultCard
          shortLink={result.short_link}
          customerMobile={customerMobile}
        />
      )}
    </div>
  );
}
