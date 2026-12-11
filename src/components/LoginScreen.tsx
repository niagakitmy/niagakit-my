"use client";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Mail, ShieldCheck, Store } from "lucide-react";

export function LoginScreen({ onBack }: { onBack: () => void }) {
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    setNotice("Phase 1 preview: the screen is ready. Email authentication will be connected in Phase 3.");
  }
  return <main className="auth-page">
    <button className="back-button" onClick={onBack}><ArrowLeft size={17}/> Back to preview</button>
    <section className="auth-card">
      <div className="brand-mark large"><Store size={25}/></div>
      <div className="eyebrow">NIAGAKIT MY</div>
      <h1>{mode === "signup" ? "Start your business workspace" : "Welcome back"}</h1>
      <p className="muted">A simpler way to manage sales, stock and profit.</p>
      <div className="trial-banner"><CheckCircle2 size={18}/><span><b>14-day free trial</b><br/>Explore all features. No payment during your trial.</span></div>
      <form onSubmit={submit} className="auth-form">
        <label>Email address</label>
        <div className="input-wrap"><Mail size={17}/><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@business.com"/></div>
        <label>Password</label>
        <input className="plain-input" type="password" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/>
        <button className="primary-button full" type="submit">{mode === "signup" ? "Start 14-day free trial" : "Sign in"}</button>
      </form>
      {notice && <div className="notice">{notice}</div>}
      <p className="auth-switch">{mode === "signup" ? "Already have an account?" : "New to NiagaKit?"} <button onClick={()=>{setMode(mode==="signup"?"login":"signup");setNotice("");}}>{mode === "signup" ? "Sign in" : "Create account"}</button></p>
      <div className="secure-note"><ShieldCheck size={15}/> Your business data should remain private and secure.</div>
    </section>
  </main>;
}
