import { z } from "zod";

export const paymentFormSchema = z.object({
  vpa: z
    .string()
    .min(3, "VPA must be at least 3 characters")
    .regex(/^[\w.-]+@[\w]+$/, "Invalid UPI ID format (e.g., name@bank)"),
  amount: z
    .number({ error: "Amount is required" })
    .positive({ error: "Amount must be greater than 0" }),
  payee_name: z.string().min(1, "Payee name is required"),
  transaction_note: z.string().optional(),
  customer_mobile: z
    .string()
    .optional()
    .refine((val) => !val || /^[6-9]\d{9}$/.test(val), {
      message: "Invalid Indian mobile number",
    }),
  customer_email: z
    .string()
    .optional()
    .refine((val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
      message: "Invalid email address",
    }),
  expires_at: z.string().optional(),
});

export type PaymentFormValues = z.infer<typeof paymentFormSchema>;
