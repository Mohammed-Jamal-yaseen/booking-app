import { Building2, Star, MapPin, Bus, Plane, ArrowLeft, Clock, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { formatPrice, formatDate } from "@/lib/utils";
import Link from "next/link";
import type { PublicCompany, PublicJourney } from "../types";

interface CompanyDetailViewProps {
  company: PublicCompany & { journeys: PublicJourney[] };
}

export function CompanyDetailView({ company }: CompanyDetailViewProps) {
  const busJourneys = company.journeys.filter((j) => j.journeyType === "BUS");
  const flightJourneys = company.journeys.filter((j) => j.journeyType === "AIRPLANE");

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-8">
        <MaxWidthWrapper>
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/companies" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              العودة للشركات
            </Link>
          </Button>

          <div className="flex items-start gap-5">
            <div className="h-20 w-20 shrink-0 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
              {company.logo ? (
                <img src={company.logo} alt={company.name} className="h-full w-full object-cover" />
              ) : (
                <Building2 className="h-10 w-10 text-primary" />
              )}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold">{company.name}</h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                {company.rating && (
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{company.rating}</span>
                  </div>
                )}
                {company.country && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {company.country}
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {company.categories.bus && (
                  <Badge variant="secondary" className="gap-1">
                    <Bus className="h-3 w-3" />
                    باصات ({busJourneys.length})
                  </Badge>
                )}
                {company.categories.airplane && (
                  <Badge variant="secondary" className="gap-1">
                    <Plane className="h-3 w-3" />
                    رحلات جوية ({flightJourneys.length})
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </MaxWidthWrapper>
      </section>

      <MaxWidthWrapper className="py-8 space-y-8">
        {company.description && (
          <Card>
            <CardContent className="pt-6">
              <p className="text-muted-foreground">{company.description}</p>
            </CardContent>
          </Card>
        )}

        {busJourneys.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Bus className="h-5 w-5" />
              رحلات الباصات
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {busJourneys.map((journey) => (
                <JourneyCard key={journey.id} journey={journey} />
              ))}
            </div>
          </section>
        )}

        {flightJourneys.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Plane className="h-5 w-5" />
              الرحلات الجوية
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {flightJourneys.map((journey) => (
                <JourneyCard key={journey.id} journey={journey} />
              ))}
            </div>
          </section>
        )}

        {company.journeys.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              لا توجد رحلات متوفرة حالياً
            </CardContent>
          </Card>
        )}
      </MaxWidthWrapper>
    </div>
  );
}

function JourneyCard({ journey }: { journey: PublicJourney }) {
  return (
    <Card className="hover:shadow-sm transition-shadow">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <Badge variant={journey.journeyType === "AIRPLANE" ? "default" : "secondary"}>
            {journey.journeyType === "AIRPLANE" ? "طائرة" : "باص"}
          </Badge>
          <span className="text-sm text-muted-foreground">
            {formatDate(journey.travelDate)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-right">
            <p className="font-semibold">{journey.originPlace}</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end">
              <Clock className="h-3 w-3" />
              {new Date(journey.departureTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <span className="h-px w-6 bg-border" />
            <ArrowLeft className="h-3 w-3" />
            <span className="h-px w-6 bg-border" />
          </div>
          <div className="text-left">
            <p className="font-semibold">{journey.destinationPlace}</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {new Date(journey.arrivalTime).toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            {journey.availableSeats} مقعد متاح
          </div>
          <p className="font-bold text-primary">{formatPrice(journey.basePrice)}</p>
        </div>
      </CardContent>
    </Card>
  );
}
