 "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, LoaderCircle, X } from "lucide-react";

export default function TaskForm({ onClose }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title, description, status })
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Could not create task.");
        return;
      }
      setTitle("");
      setDescription("");
      setStatus("pending");
      onClose?.();
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div><span className="eyebrow">A fresh little start</span><h3>Add a task</h3></div>
        {onClose && <button type="button" className="icon-button" onClick={onClose} aria-label="Close form"><X size={18} /></button>}
      </div>
      <label htmlFor="task-title">What needs doing?</label>
      <input id="task-title" className="field" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Prepare portfolio case study" maxLength={255} required />
      <label htmlFor="task-description">A few details <span className="optional">Optional</span></label>
      <textarea id="task-description" className="field field-textarea" value={description} onChange={e => setDescription(e.target.value)} placeholder="Add a note, deadline, or useful detail…" maxLength={5000} rows={3} />
      <label htmlFor="task-status">Starting status</label>
      <select id="task-status" className="field" value={status} onChange={e => setStatus(e.target.value)}>
        <option value="pending">To do</option>
        <option value="in-progress">In progress</option>
        <option value="completed">Completed</option>
      </select>
      {error && <p className="form-error">{error}</p>}
      <button className="button button-primary form-submit" disabled={loading}>{loading ? <><LoaderCircle size={16} className="spin" /> Saving…</> : <><Plus size={17} /> Add to my list</>}</button>
    </form>
  );
}
