"use client";

export default function GlobalError({ reset }) {
  return (
    <main className="center-screen">
      <div className="glass-card not-found-card">
        <span className="eyebrow">Something went off track</span>
        <h1>Let’s try that again.</h1>
        <p>Something unexpected happened. Your tasks are safe to retry.</p>
        <button className="button button-primary" onClick={() => reset()}>Try again</button>
      </div>
    </main>
  );
}
