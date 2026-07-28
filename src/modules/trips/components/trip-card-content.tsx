import { Bus, ArrowLeft, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatDate } from "@/lib/utils";

interface TripCardContentProps {
  origin: string;
  destination: string;
  date: Date;
  departureTime: Date;
  arrivalTime: Date;
  price: number;
  companyName: string;
  availableSeats: number;
  type: number;
}

export function TripCardContent({ origin, destination, date, departureTime, arrivalTime, price, companyName, availableSeats, type }: TripCardContentProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bus className="h-5 w-5 text-muted-foreground" />
          <span className="font-medium">{companyName}</span>
        </div>
        <Badge variant={type === 1 ? "default" : "secondary"}>
          {type === 1 ? "VIP" : "عادي"}
        </Badge>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-center">
          <p className="text-xl font-bold">{origin}</p>
          <p className="text-xs text-muted-foreground">
            {new Date(departureTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>
        <div className="flex-1 flex flex-col items-center">
          <span className="text-xs text-muted-foreground">{formatDate(date)}</span>
          <div className="w-full flex items-center gap-1 my-1">
            <span className="flex-1 h-px bg-border" />
            <ArrowLeft className="h-4 w-4 text-muted-foreground" />
            <span className="flex-1 h-px bg-border" />
          </div>
          <span className="text-xs text-muted-foreground">
            {Math.round((new Date(arrivalTime).getTime() - new Date(departureTime).getTime()) / 3600000)} ساعات
          </span>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold">{destination}</p>
          <p className="text-xs text-muted-foreground">
            {new Date(arrivalTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between pt-2 border-t">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{availableSeats} مقعد متاح</span>
        </div>
        <p className="text-xl font-bold text-primary">{formatPrice(price)}</p>
      </div>
    </div>
  );
}
