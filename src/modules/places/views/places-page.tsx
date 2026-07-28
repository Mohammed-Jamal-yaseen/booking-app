import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable, Column } from "@/components/shared/data-table";
import { getPlaces } from "@/modules/places/data/get-places";
import Link from "next/link";

export async function PlacesPage() {
  const result = await getPlaces();
  const places = result.success ? (result.data as any[]) : [];

  const columns: Column<any>[] = [
    { key: "name", header: "الاسم", cell: (p) => p.name },
    { key: "city", header: "المدينة", cell: (p) => p.city || "-" },
    { key: "country", header: "الدولة", cell: (p) => p.country?.name || "-" },
    {
      key: "actions",
      header: "الإجراءات",
      cell: (p) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/dashboard/places/${p.id}/view`}>عرض</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/dashboard/places/${p.id}/edit`}>تعديل</Link>
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">الأماكن والمدن</h1>
          <p className="text-muted-foreground mt-1">إدارة الأماكن والمدن</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/places/create" className="gap-2">
            <Plus className="h-4 w-4" />
            إضافة مكان
          </Link>
        </Button>
      </div>
      <DataTable columns={columns} data={places} keyExtractor={(p) => p.id} />
    </div>
  );
}
