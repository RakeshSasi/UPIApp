"use client";

import PaymentLinkForm from "./PaymentLinkForm";
import type { PaymentFormValues } from "@/lib/validators";

interface Props {
  onSubmit: (values: PaymentFormValues) => Promise<void>;
  isLoading: boolean;
}

export default function DynamicQRForm({ onSubmit, isLoading }: Props) {
  return (
    <PaymentLinkForm
      onSubmit={onSubmit}
      isLoading={isLoading}
      submitLabel="Generate Dynamic QR"
    />
  );
}
