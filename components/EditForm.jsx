 "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, LoaderCircle } from "lucide-react";

export default function EditForm({ task }) {
  const router = useRouter();
  const [title, setTitle] = useState(task.title || "");
  const [description, setDescription] = useState(task.description || "");
  const [status, setStatus] = useState(task.status || "pending");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch(`/api/tasks/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title, description, status })
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Could not update task.");
        return;
      }
      router.push(`/tasks/${task.id}`);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="editor-shell">
      <Link href={`/tasks/${task.id}`} className="back-link"><ArrowLeft size={16} /> Back to task</Link>
      <div className="editor-card glass-card">
        <span className="eyebrow">Refine your plan</span>
        <h1>Edit this task</h1>
        <p className="muted">Small adjustments can make the next step clearer.</p>
        <form className="task-form edit-task-form" onSubmit={handleSubmit}>
          <label htmlFor="edit-title">Task title</label>
          <input id="edit-title" className="field" value={title} onChange={e => setTitle(e.target.value)} maxLength={255} required />
          <label htmlFor="edit-description">Description</label>
          <textarea id="edit-description" className="field field-textarea" value={description} onChange={e => setDescription(e.target.value)} rows={5} maxLength={5000} />
          <label htmlFor="edit-status">Status</label>
          <select id="edit-status" className="field" value={status} onChange={e => setStatus(e.target.value)}>
            <option value="pending">To do</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
          {error && <p className="form-error">{error}</p>}
          <div className="form-actions">
            <Link className="button button-quiet" href={`/tasks/${task.id}`}>Cancel</Link>
            <button className="button button-primary" disabled={loading}>{loading ? <><LoaderCircle size={16} className="spin" /> Saving…</> : <><Save size={16} /> Save changes</>}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
