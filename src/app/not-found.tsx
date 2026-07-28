import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground">الصفحة غير موجودة</p>
      <Button asChild><Link href="/">العودة للرئيسية</Link></Button>
    </div>
  );
}
