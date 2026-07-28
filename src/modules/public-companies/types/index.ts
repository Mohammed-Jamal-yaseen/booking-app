export interface PublicCompany {
  id: string;
  name: string;
  logo: string | null;
  rating: number | null;
  description: string | null;
  country: string | null;
  categories: {
    bus: boolean;
    airplane: boolean;
  };
  stats: {
    totalJourneys: number;
    busJourneys: number;
    flightJourneys: number;
    minPrice: number | null;
  };
}

export interface PublicJourney {
  id: string;
  journeyType: "BUS" | "AIRPLANE";
  journeyNumber: number;
  originPlace: string;
  destinationPlace: string;
  travelDate: Date;
  departureTime: Date;
  arrivalTime: Date;
  basePrice: number;
  availableSeats: number;
  totalSeats: number;
  isPublished: boolean;
  carrierName: string | null;
  terminal: string | null;
  gate: string | null;
}

export type CompanyCategory = "ALL" | "BUS" | "AIRPLANE";
