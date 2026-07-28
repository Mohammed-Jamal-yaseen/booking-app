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
import { placeSchema, PlaceInput } from "@/modules/places/schemas/place-schema";
import { getPlaceById } from "@/modules/places/data/get-places";
import { updatePlace } from "@/modules/places/actions/place-actions";

export function PlaceEditPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [placeId, setPlaceId] = useState<string | null>(null);
  const form = useForm<PlaceInput>({
    resolver: zodResolver(placeSchema),
    defaultValues: { name: "", countryId: "", city: "", address: "" },
  });

  useEffect(() => {
    params.then(({ id }) => setPlaceId(id));
  }, [params]);

  useEffect(() => {
    if (!placeId) return;
    async function load() {
      try {
        const result = await getPlaceById(placeId!);
        if (result.success && result.data) {
          form.reset({
            name: result.data.name,
            countryId: result.data.countryId,
            city: result.data.city || "",
            address: result.data.address || "",
          });
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [placeId, form]);

  const onSubmit = useCallback(async (data: PlaceInput) => {
    if (!placeId) return;
    const result = await updatePlace(placeId, data);
    if (result.success) {
      toast.success("تم تحديث المكان بنجاح");
      router.push("/dashboard/places");
    } else {
      toast.error(result.error || "حدث خطأ");
    }
  }, [placeId, router]);

  if (loading) return <Loading />;

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader><CardTitle>تعديل المكان</CardTitle></CardHeader>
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
                حفظ التغييرات
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
