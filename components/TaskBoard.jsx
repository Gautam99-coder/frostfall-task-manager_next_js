 "use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, Plus, ArrowUpRight, CalendarDays, CheckCircle2, Circle, Clock3, ChevronLeft, ChevronRight, ListTodo, Sparkles } from "lucide-react";
import TaskForm from "@/components/TaskForm";
import TaskActions from "@/components/TaskActions";

const statusMeta = {
  pending: { label: "To do", className: "status-pending" },
  "in-progress": { label: "In progress", className: "status-progress" },
  completed: { label: "Completed", className: "status-completed" }
};

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(date);
}

export default function TaskBoard({ tasks, stats, pagination, initialSearch, initialStatus }) {
  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);
  const [showForm, setShowForm] = useState(false);

  const filteredTasks = useMemo(() => {
    const term = search.trim().toLowerCase();
    return tasks.filter(task => {
      const matchesText = !term || `${task.title} ${task.description || ""}`.toLowerCase().includes(term);
      const matchesStatus = status === "all" || task.status === status;
      return matchesText && matchesStatus;
    });
  }, [tasks, search, status]);

  function updateUrl(nextSearch, nextStatus) {
    const params = new URLSearchParams();
    if (nextSearch) params.set("search", nextSearch);
    if (nextStatus !== "all") params.set("status", nextStatus);
    const query = params.toString();
    window.history.replaceState(null, "", query ? `/tasks?${query}` : "/tasks");
  }

  function changeSearch(value) {
    setSearch(value);
    updateUrl(value, status);
  }

  function changeStatus(value) {
    setStatus(value);
    updateUrl(search, value);
  }

  const progress = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <>
      <section className="stats-row" id="today">
        <div className="stat-card stat-total"><div className="stat-icon"><ListTodo size={18} /></div><span className="stat-label">All tasks</span><strong>{stats.total}</strong><small>Things on your mind</small></div>
        <div className="stat-card"><div className="stat-icon icon-warm"><Clock3 size={18} /></div><span className="stat-label">In progress</span><strong>{stats.inProgress}</strong><small>Moving along nicely</small></div>
        <div className="stat-card"><div className="stat-icon icon-green"><CheckCircle2 size={18} /></div><span className="stat-label">Completed</span><strong>{stats.completed}</strong><small>Little wins add up</small></div>
        <div className="progress-card"><div className="progress-top"><span>YOUR MOMENTUM</span><Sparkles size={16} /></div><strong>{progress}<small>%</small></strong><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><p>{progress === 100 && stats.total ? "Everything is beautifully done." : "Every step is progress."}</p></div>
      </section>

      <section className="tasks-section" id="all-tasks">
        <div className="section-heading">
          <div><span className="eyebrow">A little at a time</span><h2>Your task garden<span>.</span></h2><p className="muted">Keep your focus on the next right thing.</p></div>
          <button className="button button-primary desktop-add" onClick={() => setShowForm(true)}><Plus size={17} /> New task</button>
        </div>
        <div className="toolbar">
          <div className="search-box"><Search size={17} /><input value={search} onChange={e => changeSearch(e.target.value)} placeholder="Find something…" aria-label="Search tasks" /></div>
          <div className="filter-box"><SlidersHorizontal size={16} /><select value={status} onChange={e => changeStatus(e.target.value)} aria-label="Filter by status"><option value="all">All statuses</option><option value="pending">To do</option><option value="in-progress">In progress</option><option value="completed">Completed</option></select></div>
          <span className="result-count">{filteredTasks.length} shown</span>
        </div>

        {filteredTasks.length ? (
          <div className="task-grid">
            {filteredTasks.map((task, index) => {
              const meta = statusMeta[task.status] || statusMeta.pending;
              return (
                <article className={`task-card task-card-${index % 3}`} key={task.id}>
                  <div className="task-card-top"><span className={`status-pill ${meta.className}`}><span />{meta.label}</span><span className="task-date"><CalendarDays size={13} />{formatDate(task.created_at)}</span></div>
                  <Link href={`/tasks/${task.id}`} className="task-card-title">{task.title}<ArrowUpRight size={17} /></Link>
                  <p className="task-description">{task.description || "A small step toward something good."}</p>
                  <div className="task-card-bottom"><span className="task-id">TASK / {String(task.id).padStart(3, "0")}</span><TaskActions taskId={task.id} compact /></div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-art">❄</div>
            <h3>{search || status !== "all" ? "Nothing in this little corner." : "A fresh page."}</h3>
            <p>{search || status !== "all" ? "Try another search or filter, or add a new task." : "Add your first task and give your thoughts somewhere to land."}</p>
            <button className="button button-primary" onClick={() => setShowForm(true)}><Plus size={17} /> Create your first task</button>
          </div>
        )}
        {pagination.pages > 1 && (
          <div className="pagination"><span>Page {pagination.page} of {pagination.pages}</span><div><Link className={`page-button ${pagination.page <= 1 ? "disabled" : ""}`} href={`/tasks?page=${pagination.page - 1}`} aria-label="Previous page"><ChevronLeft size={17} /></Link><Link className={`page-button ${pagination.page >= pagination.pages ? "disabled" : ""}`} href={`/tasks?page=${pagination.page + 1}`} aria-label="Next page"><ChevronRight size={17} /></Link></div></div>
        )}
      </section>

      {showForm && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowForm(false); }}><div className="modal-card"><TaskForm onClose={() => setShowForm(false)} /></div></div>}
    </>
  );
}
