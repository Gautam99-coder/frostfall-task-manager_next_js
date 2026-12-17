import { cookies } from "next/headers";
import { COOKIE_NAME, verifyToken } from "@/lib/auth";

export async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload || !payload.id) return null;

  return {
    id: Number(payload.id),
    name: payload.name,
    email: payload.email
  };
}
