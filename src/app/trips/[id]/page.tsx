import { TripDetailPage } from "@/modules/trips/views/trip-detail-page";

export default async function TripDetail({ params }: { params: { id: string } }) {
  return <TripDetailPage params={Promise.resolve(params)} />;
}
