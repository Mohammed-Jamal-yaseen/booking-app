"use client";
import { useState, useEffect } from "react";
import { Building2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { EmptyState } from "@/components/shared/empty-state";
import { CompanyCard } from "../components/company-card";
import { CompanyCategoryTabs } from "../components/company-category-tabs";
import { getPublicCompanies } from "../data/get-public-companies";
import type { PublicCompany, CompanyCategory } from "../types";

interface CompaniesPageViewProps {
  initialCompanies: PublicCompany[];
}

export function PublicCompaniesPage({ initialCompanies }: CompaniesPageViewProps) {
  const [category, setCategory] = useState<CompanyCategory>("ALL");
  const [search, setSearch] = useState("");
  const [companies, setCompanies] = useState<PublicCompany[]>(initialCompanies);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchCompanies() {
      setLoading(true);
      try {
        const result = await getPublicCompanies(category);
        if (result.success) {
          setCompanies(result.data);
        }
      } catch {
        // keep current data
      } finally {
        setLoading(false);
      }
    }
    fetchCompanies();
  }, [category]);

  const filtered = companies.filter((c) =>
    search ? c.name.includes(search) || c.description?.includes(search) : true
  );

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-b from-primary/5 to-background py-12">
        <MaxWidthWrapper>
          <div className="text-center space-y-4 mb-8">
            <h1 className="text-3xl font-bold md:text-4xl">شركات النقل</h1>
            <p className="text-muted-foreground max-w-lg mx-auto">
              تصفح شركات النقل المتوفرة واحجز رحلتك بسهولة
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CompanyCategoryTabs active={category} onChange={setCategory} />
            <div className="relative w-full sm:w-72">
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="ابحث عن شركة..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pr-10"
              />
            </div>
          </div>
        </MaxWidthWrapper>
      </section>

      <MaxWidthWrapper className="py-8">
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-56 rounded-lg bg-muted animate-pulse" />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Building2}
            title="لا توجد شركات"
            description="لم يتم العثور على شركات تطابق بحثك"
          />
        )}
      </MaxWidthWrapper>
    </div>
  );
}
