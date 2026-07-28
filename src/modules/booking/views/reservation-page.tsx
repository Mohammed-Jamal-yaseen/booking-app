import { Suspense } from "react";
import { ReservationWizard } from "@/modules/booking/components/reservation-wizard";
import { Loader2 } from "lucide-react";

export function ReservationPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container max-w-6xl mx-auto py-8 px-4">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[400px]">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        }>
          <ReservationWizard />
        </Suspense>
      </div>
    </div>
  );
}
