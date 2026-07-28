import { z } from "zod";

export const searchSchema = z.object({
  from: z.string().min(1, "يرجى اختيار نقطة الانطلاق"),
  to: z.string().min(1, "يرجى اختيار الوجهة"),
  date: z.string().min(1, "يرجى اختيار التاريخ"),
  type: z.enum(["BUS", "AIRPLANE"]).default("BUS"),
});

export const seatSelectionSchema = z.object({
  seatIds: z.array(z.string()).min(1, "يرجى اختيار مقعد واحد على الأقل"),
});

export const passengerInfoSchema = z.object({
  contactName: z.string().min(2, "الاسم مطلوب"),
  contactPhone: z.string().min(7, "رقم الهاتف مطلوب"),
  contactEmail: z.string().email("البريد الإلكتروني غير صحيح"),
  notes: z.string().optional(),
  passengers: z.array(z.object({
    name: z.string().min(2, "اسم الراكب مطلوب"),
    phone: z.string().optional(),
  })).min(1, "يرجى إضافة راكب واحد على الأقل"),
});

export const paymentSchema = z.object({
  paymentMethodId: z.string().min(1, "يرجى اختيار طريقة الدفع"),
});

export type SearchInput = z.infer<typeof searchSchema>;
export type SeatSelectionInput = z.infer<typeof seatSelectionSchema>;
export type PassengerInfoInput = z.infer<typeof passengerInfoSchema>;
export type PaymentInput = z.infer<typeof paymentSchema>;
