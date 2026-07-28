import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { TripOptions } from "@/modules/trips/components/trip-options";
import { getTripById } from "@/modules/trips/data/get-trips";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Ticket } from "lucide-react";

export async function TripDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getTripById(id);
  if (!result.success || !result.data) notFound();

  const trip = result.data as any;

  return (
    <MaxWidthWrapper className="py-8">
      <TripOptions
        origin={trip.originPlace}
        destination={trip.destinationPlace}
        date={trip.travelDate}
        departureTime={trip.departureTime}
        arrivalTime={trip.arrivalTime}
        price={trip.basePrice}
        companyName={trip.company?.name || "غير معروف"}
        companyLogo={trip.company?.logo}
        availableSeats={trip.availableSeats}
        totalSeats={trip.totalSeats}
        journeyType={trip.journeyType}
        images={[]}
      />
      <div className="mt-6 flex justify-center">
        <Button size="lg" className="min-w-[200px]" asChild>
          <Link href={`/reservation?journeyId=${id}`}>
            <Ticket className="ml-2 h-5 w-5" />
            احجز الآن
          </Link>
        </Button>
      </div>
    </MaxWidthWrapper>
  );
}
