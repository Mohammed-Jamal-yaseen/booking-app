"use server";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

export async function signIn(email: string, password: string) {
  try {
    const h = await headers();
    const result = await auth.api.signInEmail({
      headers: h,
      body: { email, password },
    });
    return { success: true, data: result };
  } catch (error: any) {
    return { success: false, error: error?.message || "فشل تسجيل الدخول" };
  }
}
