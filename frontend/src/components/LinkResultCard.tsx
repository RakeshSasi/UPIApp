"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Copy, MessageCircle, Check } from "lucide-react";

interface Props {
  shortLink: string;
  customerMobile?: string;
}

export default function LinkResultCard({ shortLink, customerMobile }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shortLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Please complete your payment using this link: ${shortLink}`
    );
    const phone = customerMobile ? `&phone=91${customerMobile}` : "";
    window.open(`https://wa.me/?text=${text}${phone}`, "_blank");
  };

  const handleSMS = () => {
    const body = encodeURIComponent(
      `Please complete your payment using this link: ${shortLink}`
    );
    const phone = customerMobile || "";
    window.open(`sms:${phone}?body=${body}`);
  };

  return (
    <Card className="mt-6 border-green-200 bg-green-50">
      <CardContent className="pt-6 space-y-4">
        <div className="flex items-center gap-2 text-green-700">
          <CheckCircle2 className="h-5 w-5" />
          <span className="font-semibold">Payment link generated successfully!</span>
        </div>

        <div className="flex items-center gap-2 bg-white rounded-lg border px-4 py-3">
          <code className="flex-1 text-sm break-all">{shortLink}</code>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="shrink-0"
          >
            {copied ? (
              <Check className="h-4 w-4 mr-1" />
            ) : (
              <Copy className="h-4 w-4 mr-1" />
            )}
            {copied ? "Copied" : "Copy Link"}
          </Button>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={handleWhatsApp}
            className="bg-green-600 hover:bg-green-700"
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Send via WhatsApp
          </Button>
          <Button variant="outline" onClick={handleSMS}>
            Send via SMS
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
