import { Bus, MapPin, Calendar, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice, formatDate } from "@/lib/utils";
import Link from "next/link";

const statusLabels: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  PENDING: { label: "قيد الانتظار", variant: "outline" },
  CONFIRMED: { label: "مؤكد", variant: "default" },
  CANCELLED: { label: "ملغي", variant: "destructive" },
  COMPLETED: { label: "مكتمل", variant: "secondary" },
  REFUNDED: { label: "مسترد", variant: "destructive" },
};

interface BookingCardProps {
  id: string;
  orderNumber: string;
  status: string;
  createdAt: Date;
  totalPrice: number;
  seatCount: number;
  journey: {
    originPlace: string;
    destinationPlace: string;
    travelDate: Date;
    company?: { name?: string; logo?: string };
  };
}

export function BookingCard({ id, orderNumber, status, createdAt, totalPrice, seatCount, journey }: BookingCardProps) {
  const statusInfo = statusLabels[status] || statusLabels.PENDING;
  const companyName = journey?.company?.name || "شركة النقل";

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Bus className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">{companyName}</span>
          </div>
          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
          <span className="text-sm">{journey?.originPlace || ""} ← {journey?.destinationPlace || ""}</span>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
          <span className="text-sm">{formatDate(journey?.travelDate || createdAt)}</span>
        </div>
        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{seatCount} مقاعد</span>
          </div>
          <div className="flex items-center gap-3">
            <p className="font-bold text-primary">{formatPrice(totalPrice)}</p>
            <Button size="sm" variant="outline" asChild>
              <Link href={`/tickets/${id}`}>التفاصيل</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
