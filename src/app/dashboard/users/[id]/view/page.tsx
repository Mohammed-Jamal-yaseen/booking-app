import { UserViewPage } from "@/modules/users/views/user-view-page";

export default function UserView({ params }: { params: { id: string } }) {
  return <UserViewPage params={Promise.resolve(params)} />;
}
