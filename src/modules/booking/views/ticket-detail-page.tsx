import { Bus, MapPin, Calendar, Users, CreditCard, ArrowRight } from "lucide-react";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatPrice, formatDateTime } from "@/lib/utils";
import { getTicketById } from "@/modules/booking/data/get-tickets";
import Link from "next/link";
import { notFound } from "next/navigation";

const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  PENDING: { label: "قيد الانتظار", variant: "secondary" },
  CONFIRMED: { label: "مؤكد", variant: "default" },
  CANCELLED: { label: "ملغي", variant: "destructive" },
  COMPLETED: { label: "مكتمل", variant: "outline" },
  REFUNDED: { label: "مسترد", variant: "destructive" },
};

export async function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getTicketById(id);
  if (!result.success || !result.data) notFound();

  const booking = result.data as any;
  const journey = booking.journey;
  const statusInfo = statusMap[booking.status] || { label: booking.status, variant: "secondary" as const };

  return (
    <MaxWidthWrapper className="py-8 max-w-3xl mx-auto">
      <Button variant="ghost" asChild className="mb-4">
        <Link href="/tickets" className="gap-1">
          <ArrowRight className="h-4 w-4" />
          العودة للتذاكر
        </Link>
      </Button>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>تفاصيل التذكرة</CardTitle>
            <Badge variant={statusInfo.variant} className="text-sm">
              {statusInfo.label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Bus className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-lg">{journey.company?.name || "شركة النقل"}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>رقم الحجز: {booking.orderNumber}</span>
                <Badge variant="outline" className="text-xs">
                  {journey.journeyType === "BUS" ? "حافلة" : "طائرة"}
                </Badge>
              </div>
            </div>
          </div>

          <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
            <div className="flex items-center justify-between">
              <div className="text-center">
                <p className="text-xl font-bold">{journey.originPlace}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(journey.departureTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              <div className="flex-1 flex flex-col items-center px-4">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground mt-1">
                  {new Date(journey.travelDate).toLocaleDateString("ar-SA", { day: "numeric", month: "long", year: "numeric" })}
                </span>
                <div className="flex items-center gap-2 my-1">
                  <span className="w-12 h-px bg-border" />
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="w-12 h-px bg-border" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold">{journey.destinationPlace}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(journey.arrivalTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>عدد المقاعد</span>
              </div>
              <p className="font-semibold text-lg">{booking.seatCount || 0}</p>
            </div>
            <div className="space-y-2 text-left">
              <div className="flex items-center justify-end gap-2 text-sm text-muted-foreground">
                <CreditCard className="h-4 w-4" />
                <span>طريقة الدفع</span>
              </div>
              <p className="font-semibold">{booking.paymentMethod?.name || "غير محدد"}</p>
            </div>
          </div>

          {booking.bookingSeats?.length > 0 && (
            <>
              <Separator />
              <div>
                <h3 className="font-medium mb-2">المقاعد المحجوزة</h3>
                <div className="flex flex-wrap gap-2">
                  {booking.bookingSeats.map((bs: any) => (
                    <Badge key={bs.id} variant="secondary">
                      {bs.seat?.label || `مقعد ${bs.seat?.seatNumber}`}
                    </Badge>
                  ))}
                </div>
              </div>
            </>
          )}

          {booking.notes && (
            <div className="text-sm">
              <span className="text-muted-foreground">ملاحظات:</span>
              <p className="mt-1">{booking.notes}</p>
            </div>
          )}

          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm text-muted-foreground">الإجمالي</span>
            </div>
            <p className="text-2xl font-bold text-primary">
              {formatPrice(booking.totalPrice || 0)}
            </p>
          </div>
        </CardContent>
      </Card>
    </MaxWidthWrapper>
  );
}
