import { UserEditPage } from "@/modules/users/views/user-edit-page";

export default function UserEdit({ params }: { params: { id: string } }) {
  return <UserEditPage params={Promise.resolve(params)} />;
}
