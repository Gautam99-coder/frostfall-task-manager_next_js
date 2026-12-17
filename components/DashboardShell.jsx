 "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Snowflake, Search, Plus, LogOut, Menu, X, Sun, Leaf } from "lucide-react";
import TaskForm from "@/components/TaskForm";

export default function DashboardShell({ user, children }) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function logout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
      router.replace("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="app-background">
      <header className="topbar">
        <div className="topbar-inner">
          <Link href="/tasks" className="brand"><span className="brand-symbol"><Snowflake size={20} /></span> frostfall<span className="brand-period">.</span></Link>
          <nav className={`top-nav ${mobileOpen ? "nav-open" : ""}`}>
            <Link href="/tasks" className="nav-link active" onClick={() => setMobileOpen(false)}>My workspace</Link>
            <a href="#today" className="nav-link" onClick={() => setMobileOpen(false)}>Today</a>
            <a href="#all-tasks" className="nav-link" onClick={() => setMobileOpen(false)}>All tasks</a>
          </nav>
          <div className="topbar-actions">
            <div className="user-chip"><span className="avatar">{(user.name || "U").slice(0, 1).toUpperCase()}</span><span className="user-name">{user.name}</span></div>
            <button className="icon-button logout-button" onClick={logout} disabled={loggingOut} title="Sign out" aria-label="Sign out"><LogOut size={17} /></button>
            <button className="icon-button mobile-menu" onClick={() => setMobileOpen(v => !v)} aria-label="Toggle menu">{mobileOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>
      <main className="dashboard-main">
        <section className="season-hero">
          <div className="hero-image" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="season-label"><span className="season-dot" /> YOUR CALM CORNER <span className="season-divider">/</span> WINTER EDITION</div>
            <h1>Make room for<br /><em>what matters.</em></h1>
            <p>A clear mind starts with a little clarity.<br className="desktop-break" /> Let’s make today count, gently.</p>
            <button className="button hero-button" onClick={() => setShowForm(true)}><Plus size={17} /> Add a task</button>
          </div>
          <div className="hero-note"><span>❄</span><div><strong>Slow down.</strong><small>Find your own rhythm.</small></div></div>
          <div className="hero-season-stamp"><Leaf size={18} /><span>FROST<br />& FALL</span></div>
        </section>
        {showForm && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowForm(false); }}><div className="modal-card"><TaskForm onClose={() => setShowForm(false)} /></div></div>}
        {children}
        <footer className="dashboard-footer"><span>✳</span> Make room for what matters. <span className="footer-right">A softer way to stay on track.</span></footer>
      </main>
    </div>
  );
}
