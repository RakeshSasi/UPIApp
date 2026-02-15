"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { apiGet } from "@/lib/api";

interface ExpiryCheck {
  id: string;
  is_valid: boolean;
  status: string;
  upi_url: string | null;
}

export default function PayPage() {
  const params = useParams();
  const id = params.id as string;
  const [data, setData] = useState<ExpiryCheck | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiGet<ExpiryCheck>(`/payments/${id}/check-expiry`)
      .then((res) => {
        setData(res);
        if (res.is_valid && res.upi_url) {
          const isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent);
          if (isMobile) {
            window.location.href = res.upi_url;
          }
        }
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Payment link not found");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center space-y-4">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
            <h2 className="text-xl font-semibold">Payment Link Not Found</h2>
            <p className="text-muted-foreground">
              {error || "This payment link does not exist."}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!data.is_valid) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center space-y-4">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
            <h2 className="text-xl font-semibold">Payment Link Expired</h2>
            <p className="text-muted-foreground">
              This payment link has expired and is no longer valid.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="max-w-md w-full">
        <CardContent className="pt-6 text-center space-y-4">
          <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto" />
          <h2 className="text-xl font-semibold">Payment Ready</h2>
          <p className="text-muted-foreground">
            Click below to open your UPI app and complete the payment.
          </p>
          <Button
            size="lg"
            className="w-full"
            onClick={() => {
              if (data.upi_url) window.location.href = data.upi_url;
            }}
          >
            Pay with UPI
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
