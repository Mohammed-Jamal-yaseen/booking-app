"use server";
import { db } from "@/lib/db";

export async function getPaymentMethods() {
  try {
    const methods = await db.paymentMethod.findMany({
      where: { isActive: true },
      orderBy: { name: "asc" },
    });
    return { success: true, data: methods };
  } catch {
    return { success: false, data: [], error: "حدث خطأ" };
  }
}
