import { CompanyViewPage } from "@/modules/companies/views/company-view-page";

export default function CompanyView({ params }: { params: { id: string } }) {
  return <CompanyViewPage params={Promise.resolve(params)} />;
}
