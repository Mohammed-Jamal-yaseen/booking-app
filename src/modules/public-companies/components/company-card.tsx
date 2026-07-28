import { Building2, Star, MapPin, Bus, Plane, Route } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import type { PublicCompany } from "../types";

interface CompanyCardProps {
  company: PublicCompany;
}

export function CompanyCard({ company }: CompanyCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <div className="h-14 w-14 shrink-0 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
            {company.logo ? (
              <img src={company.logo} alt={company.name} className="h-full w-full object-cover" />
            ) : (
              <Building2 className="h-7 w-7 text-primary" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-bold truncate">{company.name}</h3>
              {company.rating && (
                <div className="flex items-center gap-1 shrink-0">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{company.rating}</span>
                </div>
              )}
            </div>
            {company.country && (
              <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                <span>{company.country}</span>
              </div>
            )}
          </div>
        </div>

        {company.description && (
          <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{company.description}</p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {company.categories.bus && (
            <Badge variant="secondary" className="gap-1">
              <Bus className="h-3 w-3" />
              باصات
            </Badge>
          )}
          {company.categories.airplane && (
            <Badge variant="secondary" className="gap-1">
              <Plane className="h-3 w-3" />
              رحلات جوية
            </Badge>
          )}
          {company.stats.totalJourneys > 0 && (
            <Badge variant="outline" className="gap-1">
              <Route className="h-3 w-3" />
              {company.stats.totalJourneys} رحلة
            </Badge>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between pt-3 border-t">
          <div>
            {company.stats.minPrice !== null && (
              <p className="text-sm text-muted-foreground">
                يبدأ من{" "}
                <span className="font-bold text-primary">{formatPrice(company.stats.minPrice)}</span>
              </p>
            )}
          </div>
          <Button size="sm" asChild>
            <Link href={`/companies/${company.id}`}>عرض التفاصيل</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
