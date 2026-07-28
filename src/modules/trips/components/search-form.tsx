"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Search, MapPin, Calendar, ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";

const searchSchema = z.object({
  from: z.string().min(1, "يرجى إدخال محطة الانطلاق"),
  to: z.string().min(1, "يرجى إدخال محطة الوصول"),
  date: z.string().optional(),
});

type SearchInput = z.infer<typeof searchSchema>;

interface SearchFormProps {
  onSearch: (data: SearchInput) => void;
  defaultValues?: Partial<SearchInput>;
}

export function SearchForm({ onSearch, defaultValues }: SearchFormProps) {
  const form = useForm<SearchInput>({
    resolver: zodResolver(searchSchema),
    defaultValues: { from: "", to: "", date: "", ...defaultValues },
  });

  function swapLocations() {
    const from = form.getValues("from");
    const to = form.getValues("to");
    form.setValue("from", to);
    form.setValue("to", from);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSearch)} className="space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-end">
          <FormField
            control={form.control}
            name="from"
            render={({ field }) => (
              <FormItem className="flex-1 w-full">
                <FormControl>
                  <div className="relative">
                    <MapPin className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="من" className="pr-10" {...field} />
                  </div>
                </FormControl>
              </FormItem>
            )}
          />
          <Button type="button" variant="ghost" size="icon" onClick={swapLocations} className="shrink-0">
            <ArrowRightLeft className="h-4 w-4" />
          </Button>
          <FormField
            control={form.control}
            name="to"
            render={({ field }) => (
              <FormItem className="flex-1 w-full">
                <FormControl>
                  <div className="relative">
                    <MapPin className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="إلى" className="pr-10" {...field} />
                  </div>
                </FormControl>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex-1 w-full">
                <FormControl>
                  <div className="relative">
                    <Calendar className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input type="date" className="pr-10" {...field} />
                  </div>
                </FormControl>
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full md:w-auto">
            <Search className="ml-2 h-4 w-4" />
            بحث
          </Button>
        </div>
      </form>
    </Form>
  );
}
