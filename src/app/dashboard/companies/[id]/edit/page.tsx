import { CompanyEditPage } from "@/modules/companies/views/company-edit-page";

export default function CompanyEdit({ params }: { params: { id: string } }) {
  return <CompanyEditPage params={Promise.resolve(params)} />;
}
