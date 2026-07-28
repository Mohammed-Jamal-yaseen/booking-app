"use client";
import { cn } from "@/lib/utils";
import { ArmchairIcon, X } from "lucide-react";

interface Seat {
  id: string;
  seatNumber: number;
  label: string;
  row: number;
  col: string;
  status: string;
  isWindow: boolean;
  isAisle: boolean;
  class: string;
}

interface SeatGridProps {
  journeyType: "BUS" | "AIRPLANE";
  seats: Seat[];
  selectedSeatIds: string[];
  onSeatToggle: (seatId: string) => void;
}

export function SeatGrid({ journeyType, seats, selectedSeatIds, onSeatToggle }: SeatGridProps) {
  const cols = journeyType === "BUS" ? 4 : 6;
  const isBusiness = (seat: Seat) => seat.class === "BUSINESS" || (journeyType === "AIRPLANE" && seat.row <= 4);

  const grouped = seats.reduce<Record<number, Seat[]>>((acc, seat) => {
    if (!acc[seat.row]) acc[seat.row] = [];
    acc[seat.row].push(seat);
    return acc;
  }, {});

  const rows = Object.keys(grouped).map(Number).sort((a, b) => a - b);

  function getSeatLabel(seat: Seat): string {
    if (seat.label) return seat.label;
    let letter = "";
    if (cols === 4) {
      letter = String.fromCharCode(65 + (typeof seat.col === "string" ? seat.col.charCodeAt(0) - 65 : seat.col));
    } else {
      letter = String.fromCharCode(65 + (typeof seat.col === "string" ? seat.col.charCodeAt(0) - 65 : seat.col));
    }
    return `${seat.row}${letter}`;
  }

  function showAisleAfter(colIdx: number): boolean {
    if (cols === 4) return colIdx === 1;
    return colIdx === 1 || colIdx === 3;
  }

  function getColIndex(seat: Seat): number {
    if (typeof seat.col === "string") return seat.col.charCodeAt(0) - 65;
    return 0;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-6 text-sm justify-center">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded border border-muted-foreground/30 bg-background" />
          <span>متاح</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-primary" />
          <span>مختار</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-muted text-muted-foreground/50" />
          <span>محجوز</span>
        </div>
      </div>

      <div className="flex flex-col items-center gap-1.5">
        {rows.map((rowNum) => {
          const rowSeats = grouped[rowNum].sort((a, b) => getColIndex(a) - getColIndex(b));
          return (
            <div key={rowNum} className="flex items-center gap-1">
              {rowSeats.map((seat, idx) => {
                const isSelected = selectedSeatIds.includes(seat.id);
                const isReserved = seat.status === "RESERVED" || seat.status === "OCCUPIED";
                const biz = isBusiness(seat);
                const colIdx = getColIndex(seat);

                return (
                  <div key={seat.id} className="flex items-center">
                    {idx > 0 && showAisleAfter(getColIndex(rowSeats[idx - 1])) && (
                      <div className="w-6" />
                    )}
                    <button
                      type="button"
                      disabled={isReserved}
                      onClick={() => onSeatToggle(seat.id)}
                      className={cn(
                        "w-9 h-9 rounded-t-lg flex items-center justify-center text-xs font-medium transition-all border",
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        isReserved && "bg-muted text-muted-foreground/50 cursor-not-allowed border-muted",
                        isSelected && "bg-primary text-primary-foreground border-primary",
                        !isReserved && !isSelected && biz && "bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100",
                        !isReserved && !isSelected && !biz && "bg-background border-muted-foreground/30 hover:bg-accent hover:text-accent-foreground",
                        seat.isWindow && !isReserved && !isSelected && "border-l-2 border-l-blue-400"
                      )}
                      title={`المقعد ${getSeatLabel(seat)}`}
                    >
                      {isReserved ? (
                        <X className="h-3.5 w-3.5" />
                      ) : (
                        <ArmchairIcon className={cn("h-4 w-4", isSelected && "text-primary-foreground")} />
                      )}
                    </button>
                  </div>
                );
              })}
              <span className="text-xs text-muted-foreground w-6 text-center">{rowNum}</span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground pt-2">
        {cols === 4 ? (
          <>
            <span>نافذة</span>
            <span>ممر</span>
            <span>ممر</span>
            <span>نافذة</span>
          </>
        ) : (
          <>
            <span>نافذة</span>
            <span>ممر</span>
            <span>ممر</span>
            <span>وسط</span>
            <span>ممر</span>
            <span>نافذة</span>
          </>
        )}
      </div>
    </div>
  );
}
