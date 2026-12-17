import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = { title: "Welcome back — Frostfall" };

export default function LoginPage() {
  return (
    <div className="auth-grid">
      <section className="auth-visual">
        <div className="auth-visual-shade" />
        <Link href="/" className="brand brand-light"><span className="brand-symbol">✳</span> frostfall</Link>
        <div className="auth-quote">
          <span className="eyebrow light-eyebrow">A quieter kind of productivity</span>
          <h1>Make space for the things that matter.</h1>
          <p>One clear step at a time. Your days, thoughtfully arranged.</p>
        </div>
        <span className="photo-credit">A little calm, between seasons.</span>
      </section>
      <section className="auth-panel">
        <div className="auth-panel-inner">
          <div className="mobile-brand"><span className="brand-symbol">✳</span> frostfall</div>
          <span className="eyebrow">Your workspace is waiting</span>
          <h2>Welcome back.</h2>
          <p className="muted intro-copy">Sign in to pick up right where you left off.</p>
          <LoginForm />
          <p className="auth-switch">New to Frostfall? <Link href="/signup">Create an account</Link></p>
          <p className="auth-footnote">A little progress, every day. <span>✦</span></p>
        </div>
      </section>
    </div>
  );
}
