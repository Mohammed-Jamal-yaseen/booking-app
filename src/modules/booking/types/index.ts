export type ReservationStep = "search" | "select" | "seats" | "info" | "payment" | "confirm";

export interface ReservationState {
  step: ReservationStep;
  searchParams: {
    from: string;
    to: string;
    date: string;
    type: "BUS" | "AIRPLANE";
  };
  selectedJourney: any | null;
  selectedSeats: any[];
  passengerInfo: {
    contactName: string;
    contactPhone: string;
    contactEmail: string;
    notes?: string;
    passengers: { name: string; phone?: string }[];
  };
  paymentMethod: any | null;
  totalPrice: number;
}
