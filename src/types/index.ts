export interface TJourney {
  id: string;
  userId?: string;
  companyId?: string;
  companyLogo?: string;
  companyName?: string;
  journeyType?: "BUS" | "AIRPLANE";
  totalSeats?: number;
  availableSeats?: number;
  currencyId?: string;
  travelDate?: string;
  departureTime?: string;
  arrivalTime?: string;
  notes?: string;
  isRoundTrip?: boolean;
  isPaid?: boolean;
  isPublished?: boolean;
  journeyNumber?: number;
  originPlace?: string;
  destinationPlace?: string;
  basePrice?: number;
}

export interface TPlaceItem {
  id: string;
  name: string;
  slug: string;
  country: string;
  countryId: string;
}

export interface TPhotos {
  id: string;
  photo: string;
}

export interface TBookingOrder {
  id: string;
  orderNumber: string;
  journeyId: string;
  userId: string;
  seatCount: number;
  totalPrice: number;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED" | "REFUNDED";
  createdAt: Date;
  updatedAt: Date;
}

export interface TSearchParams {
  from?: string;
  to?: string;
  date?: string;
  type?: "go" | "return";
}

export type RoleName = "SUPER_ADMIN" | "ADMIN" | "USER";
