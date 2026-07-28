"use server";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

export async function signUp(name: string, email: string, password: string, phone?: string) {
  try {
    const h = await headers();
    const result = await auth.api.signUpEmail({
      headers: h,
      body: { name, email, password, phoneNumber: phone || "" },
    });
    return { success: true, data: result };
  } catch (error: any) {
    return { success: false, error: error?.message || "فشل إنشاء الحساب" };
  }
}
