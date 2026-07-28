"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "@/components/ui/toast";
import { placeSchema, PlaceInput } from "@/modules/places/schemas/place-schema";
import { createPlace } from "@/modules/places/actions/place-actions";

export function PlaceCreatePage() {
  const router = useRouter();
  const form = useForm<PlaceInput>({
    resolver: zodResolver(placeSchema),
    defaultValues: { name: "", countryId: "", city: "", address: "" },
  });

  async function onSubmit(data: PlaceInput) {
    const result = await createPlace(data);
    if (result.success) {
      toast.success("تم إنشاء المكان بنجاح");
      router.push("/dashboard/places");
    } else {
      toast.error(result.error || "حدث خطأ");
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader><CardTitle>إضافة مكان جديد</CardTitle></CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>اسم المكان</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="countryId" render={({ field }) => (
                <FormItem><FormLabel>الدولة</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="city" render={({ field }) => (
                <FormItem><FormLabel>المدينة</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="address" render={({ field }) => (
                <FormItem><FormLabel>العنوان</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
                إنشاء
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
