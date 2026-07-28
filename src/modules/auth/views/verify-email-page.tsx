"use client";
import { useState } from "react";
import { Mail, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { toast } from "@/components/ui/toast";

export function VerifyEmailPage() {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    if (value.length < 6) return;
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: value }),
      });
      if (!res.ok) throw new Error("فشل التحقق");
      toast.success("تم التحقق من البريد الإلكتروني بنجاح");
      window.location.href = "/login";
    } catch {
      toast.error("رمز التحقق غير صحيح");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Mail className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-2xl">تحقق من بريدك الإلكتروني</CardTitle>
        <CardDescription>أدخل رمز التحقق المكون من 6 أرقام الذي أرسلناه إلى بريدك الإلكتروني</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <InputOTP maxLength={6} value={value} onChange={setValue}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
        <Button className="w-full" onClick={onSubmit} disabled={value.length < 6 || loading}>
          {loading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
          تحقق
        </Button>
      </CardContent>
    </Card>
  );
}
