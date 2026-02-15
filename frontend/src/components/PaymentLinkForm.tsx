"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { paymentFormSchema, type PaymentFormValues } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Phone, IndianRupee, Loader2 } from "lucide-react";

interface Props {
  onSubmit: (values: PaymentFormValues) => Promise<void>;
  isLoading: boolean;
  submitLabel: string;
}

export default function PaymentLinkForm({ onSubmit, isLoading, submitLabel }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentFormSchema),
    defaultValues: {
      vpa: "",
      payee_name: "",
      amount: undefined,
      transaction_note: "",
      customer_mobile: "",
      customer_email: "",
      expires_at: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* VPA */}
        <div className="space-y-2">
          <Label htmlFor="vpa">VPA (UPI ID)</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="vpa"
              placeholder="merchant@okicici"
              className="pl-10"
              {...register("vpa")}
            />
          </div>
          {errors.vpa && (
            <p className="text-sm text-destructive">{errors.vpa.message}</p>
          )}
        </div>

        {/* Amount */}
        <div className="space-y-2">
          <Label htmlFor="amount">Amount (INR)</Label>
          <div className="relative">
            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="500.00"
              className="pl-10"
              {...register("amount", { valueAsNumber: true })}
            />
          </div>
          {errors.amount && (
            <p className="text-sm text-destructive">{errors.amount.message}</p>
          )}
        </div>

        {/* Payee Name */}
        <div className="space-y-2">
          <Label htmlFor="payee_name">Payee Name</Label>
          <Input
            id="payee_name"
            placeholder="Company Name"
            {...register("payee_name")}
          />
          {errors.payee_name && (
            <p className="text-sm text-destructive">{errors.payee_name.message}</p>
          )}
        </div>

        {/* Expiry Date & Time */}
        <div className="space-y-2">
          <Label htmlFor="expires_at">Expiry Date & Time</Label>
          <Input
            id="expires_at"
            type="datetime-local"
            {...register("expires_at")}
          />
        </div>

        {/* Transaction Note */}
        <div className="space-y-2">
          <Label htmlFor="transaction_note">Message / Invoice No</Label>
          <Input
            id="transaction_note"
            placeholder="Invoice #12345"
            {...register("transaction_note")}
          />
        </div>

        {/* Mobile Number */}
        <div className="space-y-2">
          <Label htmlFor="customer_mobile">Mobile Number</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="customer_mobile"
              placeholder="9447705688"
              className="pl-10"
              {...register("customer_mobile")}
            />
          </div>
          {errors.customer_mobile && (
            <p className="text-sm text-destructive">
              {errors.customer_mobile.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="customer_email">Customer Email (Optional)</Label>
          <Input
            id="customer_email"
            type="email"
            placeholder="customer@email.com"
            {...register("customer_email")}
          />
          {errors.customer_email && (
            <p className="text-sm text-destructive">
              {errors.customer_email.message}
            </p>
          )}
        </div>
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {submitLabel}
      </Button>
    </form>
  );
}
