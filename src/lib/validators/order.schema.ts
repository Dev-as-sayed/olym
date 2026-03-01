import { PaymentMethod } from "@/generated/prisma/enums";
import { z } from "zod";

export const orderSchema = z.object({
  addressId: z.string(),
  paymentMethod: z.nativeEnum(PaymentMethod),
  items: z.array(
    z.object({
      productId: z.string(),
      quantity: z.number().int().positive(),
    })
  ),
});

export type OrderInput = z.infer<typeof orderSchema>;
