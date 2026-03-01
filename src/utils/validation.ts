import { z } from "zod";

export const createOrderSchema = z.object({
  addressId: z.string().uuid(),
  items: z
    .array(
      z.object({
        productId: z.string().uuid(),
        quantity: z.number().int().positive().max(100),
      }),
    )
    .min(1),
  paymentMethod: z.enum(["BKASH", "NAGAD", "ROCKET", "COD"]),
  deliveryFee: z.number().min(0).optional(),
  senderPhone: z
    .string()
    .regex(/^01[3-9]\d{8}$/)
    .optional(),
});

export const initiatePaymentSchema = z.object({
  orderId: z.string().uuid(),
  senderPhone: z.string().regex(/^01[3-9]\d{8}$/),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type InitiatePaymentInput = z.infer<typeof initiatePaymentSchema>;
