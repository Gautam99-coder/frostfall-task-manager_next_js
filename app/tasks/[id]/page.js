import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock3, Edit3, Snowflake } from "lucide-react";
import pool from "@/lib/db";
import { getUser } from "@/lib/getUser";
import DashboardShell from "@/components/DashboardShell";
import TaskActions from "@/components/TaskActions";

export default async function TaskDetailsPage({ params }) {
  const user = await getUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const taskId = Number(id);
  if (!Number.isSafeInteger(taskId) || taskId <= 0) notFound();

  const [rows] = await pool.execute(
    "SELECT id, title, description, status, created_at, updated_at FROM tasks WHERE id = ? AND user_id = ? LIMIT 1",
    [taskId, user.id]
  );
  if (!rows.length) notFound();

  const task = rows[0];
  const statusLabels = { pending: "To do", "in-progress": "In progress", completed: "Completed" };
  const dateLabel = value => value ? new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(value)) : "—";

  return (
    <DashboardShell user={user}>
      <section className="detail-wrap">
        <Link href="/tasks" className="back-link"><ArrowLeft size={16} /> Back to workspace</Link>
        <article className="detail-card glass-card">
          <div className="detail-topline"><span className={`status-pill status-${task.status}`}><span />{statusLabels[task.status]}</span><span className="detail-reference">TASK / {String(task.id).padStart(3, "0")}</span></div>
          <div className="detail-icon"><Snowflake size={22} /></div>
          <span className="eyebrow">One thing at a time</span>
          <h1>{task.title}</h1>
          <p className="detail-description">{task.description || "No extra notes for this task. Sometimes simple is enough."}</p>
          <div className="detail-meta">
            <div><CalendarDays size={16} /><span><small>Created</small>{dateLabel(task.created_at)}</span></div>
            <div><Clock3 size={16} /><span><small>Last updated</small>{dateLabel(task.updated_at)}</span></div>
          </div>
          <div className="detail-actions">
            <Link className="button button-primary" href={`/tasks/${task.id}/edit`}><Edit3 size={16} /> Edit task</Link>
            <TaskActions taskId={task.id} />
          </div>
        </article>
      </section>
    </DashboardShell>
  );
}
