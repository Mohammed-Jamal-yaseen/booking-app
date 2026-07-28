"use server";
import { db } from "@/lib/db";

export async function getPlaces() {
  try {
    const places = await db.place.findMany({ include: { country: true } });
    return { success: true, data: places };
  } catch {
    return { success: false, data: [] };
  }
}

export async function getPlaceById(id: string) {
  try {
    const place = await db.place.findUnique({ where: { id }, include: { country: true } });
    return { success: true, data: place };
  } catch {
    return { success: false, data: null };
  }
}
