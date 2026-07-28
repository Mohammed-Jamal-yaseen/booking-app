import { cache } from "react";
import { headers } from "next/headers";
import { auth } from "./auth";

export const getSession = cache(async () => {
  const h = await headers();
  try {
    return await auth.api.getSession({ headers: h });
  } catch {
    return null;
  }
});
