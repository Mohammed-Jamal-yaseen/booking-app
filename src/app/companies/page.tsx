import { PublicCompaniesPage } from "@/modules/public-companies/views/companies-page";
import { getPublicCompanies } from "@/modules/public-companies/data/get-public-companies";

export default async function CompaniesRoute() {
  const result = await getPublicCompanies();
  const companies = result.success ? result.data : [];

  return <PublicCompaniesPage initialCompanies={companies} />;
}
