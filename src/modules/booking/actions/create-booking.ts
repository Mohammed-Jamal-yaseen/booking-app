"use server";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

function generateOrderNumber(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `BK-${date}-${random}`;
}

export async function createBooking(data: {
  journeyId: string;
  userId: string | null;
  seatIds: string[];
  paymentMethodId: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  notes?: string;
  passengers: { name: string; phone?: string }[];
  totalPrice: number;
  seatCount: number;
}) {
  try {
    const booking = await db.$transaction(async (tx) => {
      const booking = await tx.bookingOrder.create({
        data: {
          orderNumber: generateOrderNumber(),
          journeyId: data.journeyId,
          userId: data.userId || "guest",
          status: "PENDING",
          paymentStatus: "UNPAID",
          paymentMethodId: data.paymentMethodId,
          totalPrice: data.totalPrice,
          seatCount: data.seatCount,
          contactName: data.contactName,
          contactPhone: data.contactPhone,
          contactEmail: data.contactEmail,
          notes: data.notes,
        },
      });

      for (let i = 0; i < data.seatIds.length; i++) {
        await tx.bookingSeat.create({
          data: {
            bookingId: booking.id,
            seatId: data.seatIds[i],
            passengerName: data.passengers[i]?.name || null,
            passengerPhone: data.passengers[i]?.phone || null,
          },
        });
        await tx.seat.update({
          where: { id: data.seatIds[i] },
          data: { status: "RESERVED" },
        });
      }

      const journey = await tx.journey.update({
        where: { id: data.journeyId },
        data: {
          availableSeats: { decrement: data.seatCount },
        },
      });

      return { ...booking, journey };
    });

    revalidatePath("/tickets");
    return { success: true, data: { id: booking.id, journeyNumber: booking.journey?.journeyNumber } };
  } catch (error) {
    console.error("Create booking error:", error);
    return { success: false, error: "فشل إنشاء الحجز" };
  }
}
