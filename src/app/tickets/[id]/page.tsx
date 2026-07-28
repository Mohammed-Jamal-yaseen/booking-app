import { TicketDetailPage } from "@/modules/booking/views/ticket-detail-page";

export default async function TicketDetail({ params }: { params: { id: string } }) {
  return <TicketDetailPage params={Promise.resolve(params)} />;
}
