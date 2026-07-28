import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable, Column } from "@/components/shared/data-table";
import { getCompanies } from "@/modules/companies/data/get-companies";
import Link from "next/link";

export async function CompaniesPage() {
  const result = await getCompanies();
  const companies = result.success ? (result.data as any[]) : [];

  const columns: Column<any>[] = [
    { key: "name", header: "الاسم", cell: (c) => c.name },
    { key: "rating", header: "التقييم", cell: (c) => c.rating || "-" },
    { key: "country", header: "الدولة", cell: (c) => c.country?.name || "-" },
    {
      key: "actions",
      header: "الإجراءات",
      cell: (c) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/dashboard/companies/${c.id}/view`}>عرض</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/dashboard/companies/${c.id}/edit`}>تعديل</Link>
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">الشركات</h1>
          <p className="text-muted-foreground mt-1">إدارة شركات النقل</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/companies/create" className="gap-2">
            <Plus className="h-4 w-4" />
            إضافة شركة
          </Link>
        </Button>
      </div>
      <DataTable columns={columns} data={companies} keyExtractor={(c) => c.id} />
    </div>
  );
}
