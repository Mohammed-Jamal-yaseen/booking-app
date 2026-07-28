"use server";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createCompany(data: { name: string; countryId: string; logo?: string; rating?: number; description?: string }) {
  try {
    const slug = data.name
      .replace(/[\u0600-\u06FF]/g, (c) => c)
      .toLowerCase()
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, "-")
      .replace(/^-|-$/g, "") || `company-${Date.now()}`;
    await db.company.create({ data: { ...data, slug } });
    revalidatePath("/dashboard/companies");
    return { success: true };
  } catch {
    return { success: false, error: "فشل إنشاء الشركة" };
  }
}

export async function updateCompany(id: string, data: { name?: string; countryId?: string; logo?: string; rating?: number; description?: string }) {
  try {
    await db.company.update({ where: { id }, data });
    revalidatePath("/dashboard/companies");
    return { success: true };
  } catch {
    return { success: false, error: "فشل تحديث الشركة" };
  }
}

export async function deleteCompany(id: string) {
  try {
    await db.company.delete({ where: { id } });
    revalidatePath("/dashboard/companies");
    return { success: true };
  } catch {
    return { success: false, error: "فشل حذف الشركة" };
  }
}
