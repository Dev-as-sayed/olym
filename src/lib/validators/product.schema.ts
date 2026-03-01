import { z } from "zod";

export const productSchema = z.object({
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  price: z.number().positive(),
  discount: z.number().min(0).optional(),
  stock: z.number().int(),
  categoryId: z.string(),
});

export type ProductInput = z.infer<typeof productSchema>;
