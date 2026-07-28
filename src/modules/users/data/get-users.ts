"use server";
import { db } from "@/lib/db";

export async function getUsers() {
  try {
    const users = await db.user.findMany({ take: 50 });
    return { success: true, data: users };
  } catch {
    return { success: false, data: [] };
  }
}

export async function getUserById(id: string) {
  try {
    const user = await db.user.findUnique({ where: { id } });
    return { success: true, data: user };
  } catch {
    return { success: false, data: null };
  }
}
