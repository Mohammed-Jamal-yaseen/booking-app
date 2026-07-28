import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";

export async function requireAuth() {
  const session = await getSession();
  if (!session?.user) throw redirect("/login");
  return session;
}

export async function requireGuest() {
  const session = await getSession();
  if (session?.user) throw redirect("/");
}
