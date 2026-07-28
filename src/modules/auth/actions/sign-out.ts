"use server";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

export async function signOut() {
  try {
    const h = await headers();
    await auth.api.signOut({ headers: h });
    return { success: true };
  } catch {
    return { success: false, error: "فشل تسجيل الخروج" };
  }
}
