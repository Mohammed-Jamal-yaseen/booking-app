import { z } from "zod";

export const placeSchema = z.object({
  name: z.string().min(2, "اسم المكان يجب أن يكون أكثر من حرفين"),
  countryId: z.string().min(1, "يرجى اختيار الدولة"),
  city: z.string().optional(),
  address: z.string().optional(),
  imageUrl: z.string().optional(),
  status: z.number().optional(),
  type: z.number().optional(),
});

export type PlaceInput = z.infer<typeof placeSchema>;
