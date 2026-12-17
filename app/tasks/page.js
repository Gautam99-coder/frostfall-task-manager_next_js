import { redirect } from "next/navigation";
import pool from "@/lib/db";
import { getUser } from "@/lib/getUser";
import DashboardShell from "@/components/DashboardShell";
import TaskBoard from "@/components/TaskBoard";

export const metadata = { title: "My workspace — Frostfall" };

export default async function TasksPage({ searchParams }) {
  const user = await getUser();
  if (!user) redirect("/login");

  const params = await searchParams;
  const search = typeof params?.search === "string" ? params.search.trim().slice(0, 100) : "";
  const status = ["all", "pending", "in-progress", "completed"].includes(params?.status) ? params.status : "all";
  const requestedPage = Number(params?.page || 1);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? Math.min(requestedPage, 100000) : 1;
  const limit = 8;
  const offset = (page - 1) * limit;

  const conditions = ["user_id = ?"];
  const values = [user.id];
  if (search) {
    conditions.push("(title LIKE ? OR description LIKE ?)");
    values.push(`%${search}%`, `%${search}%`);
  }
  if (status !== "all") {
    conditions.push("status = ?");
    values.push(status);
  }
  const where = conditions.join(" AND ");

  const [[countRows], [tasks], [statRows]] = await Promise.all([
    pool.execute(`SELECT COUNT(*) AS total FROM tasks WHERE ${where}`, values),
    pool.execute(
      `SELECT id, title, description, status, created_at, updated_at
       FROM tasks WHERE ${where}
       ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`,
      [...values, limit, offset]
    ),
    pool.execute(
      `SELECT COUNT(*) AS total,
       SUM(status = 'pending') AS pending,
       SUM(status = 'in-progress') AS inProgress,
       SUM(status = 'completed') AS completed
       FROM tasks WHERE user_id = ?`,
      [user.id]
    )
  ]);

  const totalFiltered = Number(countRows[0].total || 0);
  const stats = {
    total: Number(statRows[0].total || 0),
    pending: Number(statRows[0].pending || 0),
    inProgress: Number(statRows[0].inProgress || 0),
    completed: Number(statRows[0].completed || 0)
  };

  return (
    <DashboardShell user={user}>
      <TaskBoard
        tasks={tasks}
        stats={stats}
        pagination={{ page, pages: Math.max(1, Math.ceil(totalFiltered / limit)), total: totalFiltered }}
        initialSearch={search}
        initialStatus={status}
      />
    </DashboardShell>
  );
}
