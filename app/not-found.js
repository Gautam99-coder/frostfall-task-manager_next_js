import Link from "next/link";

export default function NotFound() {
  return (
    <main className="center-screen">
      <div className="glass-card not-found-card">
        <span className="eyebrow">A little detour</span>
        <h1>Nothing here but snow.</h1>
        <p>We couldn’t find the page you were looking for.</p>
        <Link className="button button-primary" href="/tasks">Back to your tasks</Link>
      </div>
    </main>
  );
}
