import { Plane } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function FlightsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">الرحلات</h1>
        <p className="text-muted-foreground mt-1">إدارة جميع الرحلات</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plane className="h-5 w-5" />
            قائمة الرحلات
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">لا توجد رحلات حالياً</p>
        </CardContent>
      </Card>
    </div>
  );
}
