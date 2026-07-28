import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { BookingCard } from "@/modules/booking/components/booking-card";
import { EmptyState } from "@/components/shared/empty-state";
import { Ticket } from "lucide-react";
import { getTickets } from "@/modules/booking/data/get-tickets";
import Link from "next/link";

export async function TicketsPage() {
  const result = await getTickets();
  const tickets = result.success ? (result.data as any[]) : [];

  return (
    <MaxWidthWrapper className="py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">تذاكري</h1>
          <p className="text-muted-foreground mt-1">جميع حجوزاتك وتذاكرك</p>
        </div>
        <Button asChild>
          <Link href="/search" className="gap-2">
            <Plus className="h-4 w-4" />
            حجز جديد
          </Link>
        </Button>
      </div>
      {tickets.length === 0 ? (
        <EmptyState
          icon={Ticket}
          title="لا توجد تذاكر"
          description="لم تقم بأي حجز بعد. ابدأ رحلتك الآن!"
          actionLabel="ابحث عن رحلة"
          actionHref="/search"
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tickets.map((ticket: any) => (
            <BookingCard key={ticket.id} {...ticket} />
          ))}
        </div>
      )}
    </MaxWidthWrapper>
  );
}
