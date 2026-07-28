"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loading } from "@/components/shared/loading";
import { toast } from "@/components/ui/toast";
import { userSchema, UserInput } from "@/modules/users/schemas/user-schema";
import { getUserById } from "@/modules/users/data/get-users";
import { updateUser } from "@/modules/users/actions/user-actions";

export function UserEditPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const form = useForm<UserInput>({
    resolver: zodResolver(userSchema),
    defaultValues: { name: "", email: "", phoneNumber: "", role: "USER", status: "ACTIVE" },
  });

  useEffect(() => {
    params.then(({ id }) => setUserId(id));
  }, [params]);

  useEffect(() => {
    if (!userId) return;
    async function load() {
      try {
        const result = await getUserById(userId!);
        if (result.success && result.data) {
          form.reset({
            name: result.data.name,
            email: result.data.email,
            phoneNumber: result.data.phoneNumber || "",
            role: (result.data.role as any) || "USER",
            status: (result.data.status as any) || "ACTIVE",
          });
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [userId, form]);

  const onSubmit = useCallback(async (data: UserInput) => {
    if (!userId) return;
    const result = await updateUser(userId, data as any);
    if (result.success) {
      toast.success("تم تحديث المستخدم بنجاح");
      router.push("/dashboard/users");
    } else {
      toast.error(result.error || "حدث خطأ");
    }
  }, [userId, router]);

  if (loading) return <Loading />;

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader><CardTitle>تعديل المستخدم</CardTitle></CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>الاسم</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem><FormLabel>البريد الإلكتروني</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                <FormItem><FormLabel>رقم الهاتف</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="status" render={({ field }) => (
                <FormItem><FormLabel>الحالة</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
                حفظ التغييرات
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
