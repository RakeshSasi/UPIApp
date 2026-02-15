"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Download } from "lucide-react";

interface Props {
  qrCodeBase64: string;
  upiUrl: string;
  transactionRef: string;
}

export default function QRCodeDisplay({ qrCodeBase64, upiUrl, transactionRef }: Props) {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = qrCodeBase64;
    link.download = `upi-qr-${transactionRef}.png`;
    link.click();
  };

  return (
    <Card className="mt-6 border-green-200 bg-green-50">
      <CardContent className="pt-6 space-y-4">
        <div className="flex items-center gap-2 text-green-700">
          <CheckCircle2 className="h-5 w-5" />
          <span className="font-semibold">QR Code generated successfully!</span>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <img
              src={qrCodeBase64}
              alt="UPI QR Code"
              className="w-64 h-64"
            />
          </div>
          <p className="text-xs text-muted-foreground break-all max-w-md text-center">
            {upiUrl}
          </p>
          <Button onClick={handleDownload} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download QR Code
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
