import { CompanyDetailView } from "@/modules/public-companies/views/company-detail-page";
import { getPublicCompanyById } from "@/modules/public-companies/data/get-public-companies";
import { notFound } from "next/navigation";

export default async function CompanyDetailRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getPublicCompanyById(id);

  if (!result.success || !result.data) notFound();

  return <CompanyDetailView company={result.data as any} />;
}
