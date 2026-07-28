"use server";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function updateUser(id: string, data: { name?: string; email?: string; phoneNumber?: string; role?: "USER" | "ADMIN" | "SUPER_ADMIN"; status?: "ACTIVE" | "INACTIVE" | "SUSPENDED" }) {
  try {
    await db.user.update({ where: { id }, data });
    revalidatePath("/dashboard/users");
    return { success: true };
  } catch {
    return { success: false, error: "فشل تحديث المستخدم" };
  }
}

export async function deleteUser(id: string) {
  try {
    await db.user.delete({ where: { id } });
    revalidatePath("/dashboard/users");
    return { success: true };
  } catch {
    return { success: false, error: "فشل حذف المستخدم" };
  }
}
