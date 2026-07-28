import { z } from "zod";

export const companySchema = z.object({
  name: z.string().min(2, "اسم الشركة يجب أن يكون أكثر من حرفين"),
  logo: z.string().optional(),
  rating: z.number().min(0).max(5).optional(),
  description: z.string().optional(),
  countryId: z.string().min(1, "يرجى اختيار الدولة"),
});

export type CompanyInput = z.infer<typeof companySchema>;
