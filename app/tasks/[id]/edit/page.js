import { notFound, redirect } from "next/navigation";
import pool from "@/lib/db";
import { getUser } from "@/lib/getUser";
import DashboardShell from "@/components/DashboardShell";
import EditForm from "@/components/EditForm";

export default async function EditTaskPage({ params }) {
  const user = await getUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const taskId = Number(id);
  if (!Number.isSafeInteger(taskId) || taskId <= 0) notFound();

  const [rows] = await pool.execute(
    "SELECT id, title, description, status FROM tasks WHERE id = ? AND user_id = ? LIMIT 1",
    [taskId, user.id]
  );
  if (!rows.length) notFound();

  return (
    <DashboardShell user={user}>
      <EditForm task={rows[0]} />
    </DashboardShell>
  );
}
