import { MapPin, Globe, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getPlaceById } from "@/modules/places/data/get-places";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function PlaceViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getPlaceById(id);
  if (!result.success || !result.data) notFound();

  const place = result.data as any;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Button variant="ghost" asChild><Link href="/dashboard/places">← العودة</Link></Button>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin className="h-8 w-8 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">{place.name}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <span>{place.country?.name || "غير محدد"}</span>
          </div>
          {place.city && (
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <span>{place.city}</span>
            </div>
          )}
          {place.address && <p className="text-muted-foreground">{place.address}</p>}
          <div className="flex gap-2">
            <Button asChild><Link href={`/dashboard/places/${id}/edit`}>تعديل</Link></Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
