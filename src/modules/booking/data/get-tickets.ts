"use server";
import { db } from "@/lib/db";

export async function getTickets() {
  try {
    const bookings = await db.bookingOrder.findMany({
      include: {
        journey: { include: { company: true } },
        paymentMethod: true,
        bookingSeats: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return { success: true, data: bookings };
  } catch {
    return { success: false, data: [] };
  }
}

export async function getTicketById(id: string) {
  try {
    const booking = await db.bookingOrder.findUnique({
      where: { id },
      include: {
        journey: { include: { company: true, currency: true, seats: true } },
        paymentMethod: true,
        bookingSeats: { include: { seat: true } },
      },
    });
    return { success: true, data: booking };
  } catch {
    return { success: false, data: null };
  }
}
