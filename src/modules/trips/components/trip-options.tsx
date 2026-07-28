"use client";
import { Bus, MapPin, Clock, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPrice, formatDate } from "@/lib/utils";
import { PhotoSwiper } from "./photo-swiper";

interface TripOptionsProps {
  origin: string;
  destination: string;
  date: Date;
  departureTime: Date;
  arrivalTime: Date;
  price: number;
  companyName: string;
  companyLogo?: string;
  availableSeats: number;
  totalSeats: number;
  journeyType: string;
  images?: { id: string; photo: string }[];
}

export function TripOptions({ origin, destination, date, departureTime, arrivalTime, price, companyName, availableSeats, totalSeats, journeyType, images }: TripOptionsProps) {
  const seatsLeft = availableSeats;
  const seatPercentage = (seatsLeft / totalSeats) * 100;

  return (
    <div className="space-y-6">
      {images && images.length > 0 && <PhotoSwiper images={images} className="rounded-lg overflow-hidden" />}
      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bus className="h-6 w-6 text-primary" />
              <div>
                <p className="font-semibold">{companyName}</p>
                <Badge variant={journeyType === "AIRPLANE" ? "default" : "secondary"}>
                  {journeyType === "AIRPLANE" ? "طائرة" : "باص"}
                </Badge>
              </div>
            </div>
            <p className="text-2xl font-bold text-primary">{formatPrice(price)}</p>
          </div>
          <Separator />
          <div className="flex items-center gap-4">
            <div className="text-center flex-1">
              <p className="text-xl font-bold">{origin}</p>
              <p className="text-sm text-muted-foreground">
                {new Date(departureTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{formatDate(date)}</span>
              <div className="flex items-center gap-1 my-1">
                <span className="w-12 h-px bg-border" />
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="w-12 h-px bg-border" />
              </div>
              <span className="text-xs text-muted-foreground">
                {Math.round((new Date(arrivalTime).getTime() - new Date(departureTime).getTime()) / 3600000)} ساعات
              </span>
            </div>
            <div className="text-center flex-1">
              <p className="text-xl font-bold">{destination}</p>
              <p className="text-sm text-muted-foreground">
                {new Date(arrivalTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">المقاعد المتاحة</span>
              </div>
              <span className="font-semibold">{seatsLeft} / {totalSeats}</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${seatPercentage}%` }} />
            </div>
          </div>
          <Button className="w-full" size="lg">
            احجز الآن
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
