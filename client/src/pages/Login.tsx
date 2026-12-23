import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext";

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("demo@creditpath.local");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    try {
      await login({ email, password });
      navigate("/dashboard");
    } catch {
      setError("Invalid login. Use the seeded demo user or create a new account.");
    }
  }

  return (
    <AuthFrame title="Welcome back" subtitle="Sign in to view card readiness, spending insights, and recommendations.">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Field label="Email" value={email} onChange={setEmail} type="email" autoComplete="email" />
        <Field label="Password" value={password} onChange={setPassword} type="password" autoComplete="current-password" />
        {error ? <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</div> : null}
        <button className="btn-primary w-full" type="submit">Login</button>
      </form>
      <div className="mt-4 rounded-md border border-brand-100 bg-brand-50 p-3 text-xs leading-5 text-brand-700">
        <span className="font-bold">Demo sign-in is prefilled.</span> Use it to explore the walkthrough, or replace the details with your own local account.
      </div>
      <p className="mt-5 text-center text-sm text-muted">
        New to CreditPath? <Link className="font-semibold text-brand-700" to="/signup">Create an account</Link>
      </p>
    </AuthFrame>
  );
}

export function AuthFrame({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen bg-[#f6f8fb] lg:grid-cols-[1.05fr_0.95fr]">
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md rounded-lg border border-line bg-white p-8 shadow-panel">
          <div className="mb-8">
            <div className="text-sm font-bold text-brand-700">CreditPath</div>
            <h1 className="mt-3 text-3xl font-bold text-ink">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-muted">{subtitle}</p>
          </div>
          {children}
        </div>
      </section>
      <section className="hidden border-l border-line bg-ink p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <h2 className="max-w-lg text-4xl font-bold leading-tight">Credit card recommendations backed by profile and spending behavior.</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-slate-300">
            Demo-quality banking workflows with transparent rules, transaction insights, and readiness tips.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {["Eligibility", "Insights", "Admin trends"].map((item) => (
            <div className="rounded-lg border border-white/15 bg-white/10 p-4" key={item}>
              <div className="text-sm font-semibold">{item}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function Field({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  hint,
  error
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  hint?: string;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="flex items-center justify-between gap-3"><span className="label">{label}</span>{hint ? <span className="text-xs text-muted">{hint}</span> : null}</span>
      <input className={`input mt-1 ${error ? "border-red-400 focus:border-red-500 focus:ring-red-100" : ""}`} type={type} value={value} onChange={(event) => onChange(event.target.value)} autoComplete={autoComplete} aria-invalid={Boolean(error)} required />
      {error ? <span className="mt-1 block text-xs font-medium text-red-700">{error}</span> : null}
    </label>
  );
}
