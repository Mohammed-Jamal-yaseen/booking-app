"use server";
import { db } from "@/lib/db";

export async function getCompanies() {
  try {
    const companies = await db.company.findMany({ include: { country: true } });
    return { success: true, data: companies };
  } catch {
    return { success: false, data: [] };
  }
}

export async function getCompanyById(id: string) {
  try {
    const company = await db.company.findUnique({ where: { id }, include: { country: true, journeys: true } });
    return { success: true, data: company };
  } catch {
    return { success: false, data: null };
  }
}
