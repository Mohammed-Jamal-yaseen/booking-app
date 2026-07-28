import { TJourney } from "@/types";

export function formatTripData(trip: TJourney) {
  return {
    ...trip,
    formattedPrice: new Intl.NumberFormat("ar-SA", {
      style: "currency",
      currency: trip.currencyId || "SAR",
    }).format(trip.basePrice || 0),
    formattedDate: new Intl.DateTimeFormat("ar-SA", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(trip.travelDate || new Date())),
    typeLabel: trip.journeyType === "AIRPLANE" ? "طائرة" : "باص",
  };
}
