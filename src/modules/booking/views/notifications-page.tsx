"use client";
import { useState, useEffect } from "react";
import { Bell, CheckCheck, Info, AlertCircle, CheckCircle } from "lucide-react";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/shared/loading";
import { EmptyState } from "@/components/shared/empty-state";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
}

const typeIcons = {
  info: Info,
  success: CheckCircle,
  warning: AlertCircle,
  error: AlertCircle,
};

const typeColors = {
  info: "text-blue-500 bg-blue-50 dark:bg-blue-950",
  success: "text-green-500 bg-green-50 dark:bg-green-950",
  warning: "text-yellow-500 bg-yellow-50 dark:bg-yellow-950",
  error: "text-red-500 bg-red-50 dark:bg-red-950",
};

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/notifications");
        const data = await res.json();
        setNotifications(data.data || []);
      } catch {
        setNotifications([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <Loading />;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <MaxWidthWrapper className="py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">الإشعارات</h1>
          <p className="text-muted-foreground mt-1">
            {unreadCount > 0 ? `${unreadCount} إشعار غير مقروء` : "لا توجد إشعارات جديدة"}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" className="gap-2">
            <CheckCheck className="h-4 w-4" />
            تحديد الكل كمقروء
          </Button>
        )}
      </div>
      {notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="لا توجد إشعارات"
          description="سوف تظهر هنا الإشعارات الجديدة"
        />
      ) : (
        <div className="space-y-3">
          {notifications.map((notif) => {
            const Icon = typeIcons[notif.type];
            return (
              <Card key={notif.id} className={cn("transition-colors", !notif.read && "border-primary/30 bg-primary/5")}>
                <CardContent className="flex items-start gap-4 p-4">
                  <div className={cn("p-2 rounded-full shrink-0", typeColors[notif.type])}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{notif.title}</p>
                    <p className="text-sm text-muted-foreground">{notif.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{notif.createdAt}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </MaxWidthWrapper>
  );
}
