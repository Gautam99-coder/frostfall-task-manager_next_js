import Link from "next/link";
import SignupForm from "@/components/auth/SignupForm";

export const metadata = { title: "Create your space — Frostfall" };

export default function SignupPage() {
  return (
    <div className="auth-grid">
      <section className="auth-visual signup-visual">
        <div className="auth-visual-shade" />
        <Link href="/" className="brand brand-light"><span className="brand-symbol">✳</span> frostfall</Link>
        <div className="auth-quote">
          <span className="eyebrow light-eyebrow">A fresh page, a fresh start</span>
          <h1>Let your next chapter feel a little lighter.</h1>
          <p>Collect your plans, find your rhythm, and enjoy the small wins.</p>
        </div>
        <span className="photo-credit">Breathe in. Begin again.</span>
      </section>
      <section className="auth-panel">
        <div className="auth-panel-inner">
          <div className="mobile-brand"><span className="brand-symbol">✳</span> frostfall</div>
          <span className="eyebrow">Start with a simple step</span>
          <h2>Create your space.</h2>
          <p className="muted intro-copy">A thoughtful place for everything on your mind.</p>
          <SignupForm />
          <p className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></p>
          <p className="auth-footnote">Made for your everyday momentum. <span>✦</span></p>
        </div>
      </section>
    </div>
  );
}
