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
import { companySchema, CompanyInput } from "@/modules/companies/schemas/company-schema";
import { getCompanyById } from "@/modules/companies/data/get-companies";
import { updateCompany } from "@/modules/companies/actions/company-actions";

export function CompanyEditPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [companyId, setCompanyId] = useState<string | null>(null);
  const form = useForm<CompanyInput>({
    resolver: zodResolver(companySchema),
    defaultValues: { name: "", countryId: "", description: "" },
  });

  useEffect(() => {
    params.then(({ id }) => setCompanyId(id));
  }, [params]);

  useEffect(() => {
    if (!companyId) return;
    async function load() {
      try {
        const result = await getCompanyById(companyId!);
        if (result.success && result.data) {
          form.reset({
            name: result.data.name,
            countryId: result.data.countryId,
            description: result.data.description || "",
          });
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [companyId, form]);

  const onSubmit = useCallback(async (data: CompanyInput) => {
    if (!companyId) return;
    const result = await updateCompany(companyId, data);
    if (result.success) {
      toast.success("تم تحديث الشركة بنجاح");
      router.push("/dashboard/companies");
    } else {
      toast.error(result.error || "حدث خطأ");
    }
  }, [companyId, router]);

  if (loading) return <Loading />;

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader><CardTitle>تعديل الشركة</CardTitle></CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>اسم الشركة</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="countryId" render={({ field }) => (
                <FormItem><FormLabel>الدولة</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>الوصف</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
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
