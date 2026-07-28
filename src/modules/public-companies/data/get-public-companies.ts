"use server";
import { db } from "@/lib/db";

export async function getPublicCompanies(category?: "ALL" | "BUS" | "AIRPLANE") {
  try {
    const where: any = {};

    if (category && category !== "ALL") {
      where.journeys = {
        some: {
          journeyType: category,
          isPublished: true,
        },
      };
    }

    const companies = await db.company.findMany({
      where,
      include: {
        country: true,
        journeys: {
          where: { isPublished: true },
          select: {
            id: true,
            journeyType: true,
            basePrice: true,
            originPlace: true,
            destinationPlace: true,
          },
        },
      },
      orderBy: { name: "asc" },
    });

    const enriched = companies.map((company) => {
      const busJourneys = company.journeys.filter((j) => j.journeyType === "BUS");
      const flightJourneys = company.journeys.filter((j) => j.journeyType === "AIRPLANE");

      return {
        id: company.id,
        name: company.name,
        logo: company.logo,
        rating: company.rating,
        description: company.description,
        country: company.country?.name || null,
        categories: {
          bus: busJourneys.length > 0,
          airplane: flightJourneys.length > 0,
        },
        stats: {
          totalJourneys: company.journeys.length,
          busJourneys: busJourneys.length,
          flightJourneys: flightJourneys.length,
          minPrice:
            company.journeys.length > 0
              ? Math.min(...company.journeys.map((j) => j.basePrice))
              : null,
        },
      };
    });

    return { success: true, data: enriched };
  } catch {
    return { success: false, data: [] };
  }
}

export async function getPublicCompanyById(id: string) {
  try {
    const company = await db.company.findUnique({
      where: { id },
      include: {
        country: true,
        journeys: {
          where: { isPublished: true },
          include: { currency: true },
          orderBy: { travelDate: "asc" },
        },
      },
    });

    if (!company) return { success: false, data: null };

    const busJourneys = company.journeys.filter((j) => j.journeyType === "BUS");
    const flightJourneys = company.journeys.filter((j) => j.journeyType === "AIRPLANE");

    const enriched = {
      id: company.id,
      name: company.name,
      logo: company.logo,
      rating: company.rating,
      description: company.description,
      country: company.country?.name || null,
      categories: {
        bus: busJourneys.length > 0,
        airplane: flightJourneys.length > 0,
      },
      stats: {
        totalJourneys: company.journeys.length,
        busJourneys: busJourneys.length,
        flightJourneys: flightJourneys.length,
        minPrice:
          company.journeys.length > 0
            ? Math.min(...company.journeys.map((j) => j.basePrice))
            : null,
      },
      journeys: company.journeys.map((j) => ({
        id: j.id,
        journeyType: j.journeyType,
        journeyNumber: j.journeyNumber,
        originPlace: j.originPlace,
        destinationPlace: j.destinationPlace,
        travelDate: j.travelDate,
        departureTime: j.departureTime,
        arrivalTime: j.arrivalTime,
        basePrice: j.basePrice,
        availableSeats: j.availableSeats,
        totalSeats: j.totalSeats,
        isPublished: j.isPublished,
        carrierName: j.carrierName,
        terminal: j.terminal,
        gate: j.gate,
      })),
    };

    return { success: true, data: enriched };
  } catch {
    return { success: false, data: null };
  }
}
