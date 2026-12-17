 "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, LoaderCircle } from "lucide-react";

export default function TaskActions({ taskId, compact = false }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    if (!window.confirm("Delete this task permanently?")) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "DELETE",
        credentials: "include"
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Could not delete task.");
        return;
      }
      router.replace("/tasks");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="task-action-wrap">
      <button className={compact ? "icon-button danger-icon" : "button button-quiet danger-button"} type="button" onClick={handleDelete} disabled={loading} aria-label="Delete task">
        {loading ? <LoaderCircle size={16} className="spin" /> : <Trash2 size={16} />}
        {!compact && "Delete"}
      </button>
      {error && <span className="inline-error">{error}</span>}
    </div>
  );
}
