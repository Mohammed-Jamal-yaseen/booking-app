import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TripCard } from "./trip-card";

interface Trip {
  id: string;
  originPlace: string;
  destinationPlace: string;
  travelDate: Date;
  departureTime: Date;
  arrivalTime: Date;
  basePrice: number;
  totalSeats: number;
  availableSeats: number;
  journeyType: string;
  company: { name: string; logo?: string };
}

interface TripListProps {
  title: string;
  trips: Trip[];
  viewAllHref?: string;
}

export function TripList({ title, trips, viewAllHref }: TripListProps) {
  if (!trips.length) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{title}</h2>
        {viewAllHref && (
          <Button variant="ghost" asChild>
            <Link href={viewAllHref} className="gap-1">
              عرض الكل
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {trips.map((trip) => (
          <TripCard
            key={trip.id}
            id={trip.id}
            origin={trip.originPlace}
            destination={trip.destinationPlace}
            date={trip.travelDate}
            departureTime={trip.departureTime}
            arrivalTime={trip.arrivalTime}
            price={trip.basePrice}
            companyName={trip.company.name}
            companyLogo={trip.company.logo}
            availableSeats={trip.availableSeats}
            journeyType={trip.journeyType}
          />
        ))}
      </div>
    </section>
  );
}
