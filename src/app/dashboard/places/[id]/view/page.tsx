import { PlaceViewPage } from "@/modules/places/views/place-view-page";

export default function PlaceView({ params }: { params: { id: string } }) {
  return <PlaceViewPage params={Promise.resolve(params)} />;
}
