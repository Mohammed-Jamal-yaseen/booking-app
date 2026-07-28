import { User, Mail, Phone, BadgeCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getUserById } from "@/modules/users/data/get-users";
import { formatDateTime } from "@/lib/utils";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function UserViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getUserById(id);
  if (!result.success || !result.data) notFound();

  const user = result.data as any;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Button variant="ghost" asChild><Link href="/dashboard/users">← العودة</Link></Button>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-8 w-8 text-primary" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-2xl">{user.name}</CardTitle>
                {user.emailVerified && <BadgeCheck className="h-5 w-5 text-blue-500" />}
              </div>
              <Badge variant="outline" className="mt-1">{user.role || "مستخدم"}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span>{user.email}</span>
          </div>
          {user.phoneNumber && (
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{user.phoneNumber}</span>
            </div>
          )}
          {user.createdAt && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">تاريخ التسجيل: {formatDateTime(user.createdAt)}</span>
            </div>
          )}
          <div className="flex gap-2 pt-4">
            <Button asChild><Link href={`/dashboard/users/${id}/edit`}>تعديل</Link></Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
