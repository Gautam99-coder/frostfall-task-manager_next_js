import { redirect } from "next/navigation";
import { getUser } from "@/lib/getUser";

export default async function HomePage() {
  const user = await getUser();
  redirect(user ? "/tasks" : "/login");
}
