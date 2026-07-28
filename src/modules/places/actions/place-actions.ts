"use server";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createPlace(data: { name: string; countryId: string; city?: string }) {
  try {
    const slug = data.name
      .replace(/[\u0600-\u06FF]/g, (c) => c)
      .toLowerCase()
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, "-")
      .replace(/^-|-$/g, "") || `place-${Date.now()}`;
    await db.place.create({
      data: {
        name: data.name,
        slug,
        countryId: data.countryId,
        city: data.city || "",
      },
    });
    revalidatePath("/dashboard/places");
    return { success: true };
  } catch {
    return { success: false, error: "فشل إنشاء المكان" };
  }
}

export async function updatePlace(id: string, data: { name?: string; countryId?: string; city?: string }) {
  try {
    await db.place.update({ where: { id }, data });
    revalidatePath("/dashboard/places");
    return { success: true };
  } catch {
    return { success: false, error: "فشل تحديث المكان" };
  }
}

export async function deletePlace(id: string) {
  try {
    await db.place.delete({ where: { id } });
    revalidatePath("/dashboard/places");
    return { success: true };
  } catch {
    return { success: false, error: "فشل حذف المكان" };
  }
}
