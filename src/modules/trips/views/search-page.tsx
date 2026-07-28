"use client";
import { useState } from "react";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { SearchForm } from "@/modules/trips/components/search-form";
import { TripList } from "@/modules/trips/components/trip-list";
import { getTrips } from "@/modules/trips/data/get-trips";

interface Trip {
  id: string;
  originPlace: string;
  destinationPlace: string;
  travelDate: Date;
  departureTime: Date;
  arrivalTime: Date;
  basePrice: number;
  totalSeats: number;
  availableSeats: number;
  journeyType: string;
  company: { name: string; logo?: string };
}

export function SearchPage() {
  const [results, setResults] = useState<Trip[]>([]);
  const [searched, setSearched] = useState(false);

  async function onSearch(data: { from: string; to: string; date?: string }) {
    const result = await getTrips();
    if (!result.success) return;
    const trips = result.data as Trip[];
    const filtered = trips.filter((t) => {
      const matchFrom = t.originPlace.includes(data.from);
      const matchTo = t.destinationPlace.includes(data.to);
      const matchDate = data.date
        ? new Date(t.travelDate).toISOString().startsWith(data.date)
        : true;
      return matchFrom && matchTo && matchDate;
    });
    setResults(filtered);
    setSearched(true);
  }

  return (
    <MaxWidthWrapper className="py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">البحث عن رحلة</h1>
        <p className="text-muted-foreground mt-1">ابحث عن رحلات الباصات المتاحة</p>
      </div>
      <div className="bg-card border rounded-lg p-4 md:p-6">
        <SearchForm onSearch={onSearch} />
      </div>
      {searched && (
        <TripList
          title={results.length ? `نتائج البحث (${results.length})` : "لا توجد نتائج"}
          trips={results}
        />
      )}
    </MaxWidthWrapper>
  );
}
