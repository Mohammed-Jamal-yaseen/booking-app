import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { TripList } from "@/modules/trips/components/trip-list";
import { getTrips } from "@/modules/trips/data/get-trips";

export async function TripsPage() {
  const result = await getTrips();
  const trips = result.success ? (result.data as any[]) : [];

  return (
    <MaxWidthWrapper className="py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">الرحلات المتاحة</h1>
        <p className="text-muted-foreground mt-1">اختر رحلتك واحجز الآن</p>
      </div>
      <TripList title="جميع الرحلات" trips={trips} />
    </MaxWidthWrapper>
  );
}
