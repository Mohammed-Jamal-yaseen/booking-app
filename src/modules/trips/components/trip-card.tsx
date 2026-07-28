import { Bus, MapPin, Clock, Users, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice, formatDate } from "@/lib/utils";
import Link from "next/link";

interface TripCardProps {
  id: string;
  origin: string;
  destination: string;
  date: Date;
  departureTime: Date;
  arrivalTime: Date;
  price: number;
  companyName: string;
  companyLogo?: string;
  availableSeats: number;
  journeyType: string;
}

export function TripCard({ id, origin, destination, date, departureTime, arrivalTime, price, companyName, availableSeats, journeyType }: TripCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Bus className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">{companyName}</span>
          </div>
          <Badge variant={journeyType === "AIRPLANE" ? "default" : "secondary"}>
            {journeyType === "AIRPLANE" ? "طائرة" : "باص"}
          </Badge>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1">
            <p className="font-semibold text-lg">{origin}</p>
            <p className="text-xs text-muted-foreground">
              {new Date(departureTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
          <div className="flex flex-col items-center px-2">
            <span className="text-xs text-muted-foreground">{formatDate(date)}</span>
            <div className="flex items-center gap-1 my-1">
              <span className="h-px w-8 bg-border" />
              <ArrowLeft className="h-3 w-3 text-muted-foreground" />
              <span className="h-px w-8 bg-border" />
            </div>
            <span className="text-xs text-muted-foreground">
              {Math.round((new Date(arrivalTime).getTime() - new Date(departureTime).getTime()) / 3600000)} س
            </span>
          </div>
          <div className="flex-1 text-left">
            <p className="font-semibold text-lg">{destination}</p>
            <p className="text-xs text-muted-foreground">
              {new Date(arrivalTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{availableSeats} مقعد</span>
            </div>
            <p className="text-lg font-bold text-primary">{formatPrice(price)}</p>
          </div>
          <Button size="sm" asChild>
            <Link href={`/trips/${id}`}>حجز</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
