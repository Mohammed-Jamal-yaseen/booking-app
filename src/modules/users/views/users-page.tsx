import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DataTable, Column } from "@/components/shared/data-table";
import { getUsers } from "@/modules/users/data/get-users";
import Link from "next/link";

export async function UsersPage() {
  const result = await getUsers();
  const users = result.success ? (result.data as any[]) : [];

  const columns: Column<any>[] = [
    { key: "name", header: "الاسم", cell: (u) => u.name },
    { key: "email", header: "البريد الإلكتروني", cell: (u) => u.email },
    { key: "role", header: "الدور", cell: (u) => <Badge variant="outline">{u.role || "مستخدم"}</Badge> },
    {
      key: "status",
      header: "الحالة",
      cell: (u) => (
        <Badge variant={u.status === "ACTIVE" ? "default" : "destructive"}>
          {u.status === "ACTIVE" ? "نشط" : u.status === "SUSPENDED" ? "معلّق" : "غير نشط"}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "الإجراءات",
      cell: (u) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/dashboard/users/${u.id}/view`}>عرض</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/dashboard/users/${u.id}/edit`}>تعديل</Link>
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">المستخدمين</h1>
          <p className="text-muted-foreground mt-1">إدارة المستخدمين</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/users/create" className="gap-2">
            <Plus className="h-4 w-4" />
            إضافة مستخدم
          </Link>
        </Button>
      </div>
      <DataTable columns={columns} data={users} keyExtractor={(u) => u.id} />
    </div>
  );
}
