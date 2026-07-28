import { PlaceEditPage } from "@/modules/places/views/place-edit-page";

export default function PlaceEdit({ params }: { params: { id: string } }) {
  return <PlaceEditPage params={Promise.resolve(params)} />;
}
