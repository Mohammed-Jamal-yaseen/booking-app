"use client";
import { Bus, Plane, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CompanyCategory } from "../types";

interface CompanyCategoryTabsProps {
  active: CompanyCategory;
  onChange: (category: CompanyCategory) => void;
}

const categories: { value: CompanyCategory; label: string; icon: typeof Bus }[] = [
  { value: "ALL", label: "الكل", icon: LayoutGrid },
  { value: "BUS", label: "باصات", icon: Bus },
  { value: "AIRPLANE", label: "رحلات جوية", icon: Plane },
];

export function CompanyCategoryTabs({ active, onChange }: CompanyCategoryTabsProps) {
  return (
    <div className="flex gap-2">
      {categories.map((cat) => (
        <Button
          key={cat.value}
          variant={active === cat.value ? "default" : "outline"}
          className={cn("gap-2", active === cat.value && "shadow-sm")}
          onClick={() => onChange(cat.value)}
        >
          <cat.icon className="h-4 w-4" />
          {cat.label}
        </Button>
      ))}
    </div>
  );
}
