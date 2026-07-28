import { Building2, Star, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getCompanyById } from "@/modules/companies/data/get-companies";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function CompanyViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getCompanyById(id);
  if (!result.success || !result.data) notFound();

  const company = result.data as any;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Button variant="ghost" asChild><Link href="/dashboard/companies">← العودة</Link></Button>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Building2 className="h-8 w-8 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">{company.name}</CardTitle>
              {company.rating && (
                <div className="flex items-center gap-1 mt-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">{company.rating}</span>
                </div>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <span>{company.country?.name || "غير محدد"}</span>
          </div>
          {company.description && <p className="text-muted-foreground">{company.description}</p>}
          <div className="flex gap-2">
            <Button asChild><Link href={`/dashboard/companies/${id}/edit`}>تعديل</Link></Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
