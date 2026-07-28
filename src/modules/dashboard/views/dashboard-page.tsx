import { Bus, Ticket, Users, Building2, DollarSign } from "lucide-react";
import { StatsCard } from "@/modules/dashboard/components/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">لوحة التحكم</h1>
        <p className="text-muted-foreground mt-1">نظرة عامة على النظام</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard icon={Bus} title="الرحلات" value="156" trend={{ value: 12, positive: true }} />
        <StatsCard icon={Ticket} title="الحجوزات" value="1,234" trend={{ value: 8, positive: true }} />
        <StatsCard icon={Users} title="المستخدمين" value="892" trend={{ value: 5, positive: true }} />
        <StatsCard icon={Building2} title="الشركات" value="24" trend={{ value: 2, positive: false }} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>أحدث الحجوزات</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">لا توجد حجوزات حديثة</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>الإيرادات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <DollarSign className="h-6 w-6 text-green-500" />
              <p className="text-3xl font-bold">45,678 ريال</p>
            </div>
            <p className="text-sm text-muted-foreground mt-1">هذا الشهر</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
