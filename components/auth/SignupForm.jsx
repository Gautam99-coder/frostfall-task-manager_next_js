 "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserRound, Mail, Lock, Eye, EyeOff, ArrowRight, LoaderCircle } from "lucide-react";

export default function SignupForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm(current => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Unable to create your account.");
        return;
      }
      router.replace("/tasks");
      router.refresh();
    } catch {
      setError("Could not connect. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <label htmlFor="signup-name">Your name</label>
      <div className="input-wrap"><UserRound size={17} /><input id="signup-name" autoComplete="name" placeholder="How should we call you?" value={form.name} onChange={e => update("name", e.target.value)} maxLength={100} required /></div>
      <label htmlFor="signup-email">Email address</label>
      <div className="input-wrap"><Mail size={17} /><input id="signup-email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={e => update("email", e.target.value)} required /></div>
      <label htmlFor="signup-password">Password</label>
      <div className="input-wrap"><Lock size={17} /><input id="signup-password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="At least 8 characters" value={form.password} onChange={e => update("password", e.target.value)} minLength={8} required /><button type="button" className="icon-button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(v => !v)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-primary auth-submit" disabled={loading}>{loading ? <><LoaderCircle className="spin" size={17} /> Creating…</> : <>Create account <ArrowRight size={17} /></>}</button>
    </form>
  );
}
