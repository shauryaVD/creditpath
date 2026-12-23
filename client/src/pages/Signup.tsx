import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext";
import { AuthFrame, Field } from "./Login";

export function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [path, setPath] = useState<"student" | "personal" | "business" | "">("");
  const passwordTooShort = password.length > 0 && password.length < 8;
  const passwordsDoNotMatch = confirmPassword.length > 0 && password !== confirmPassword;
  const canSubmit = Boolean(path) && name.trim().length >= 2 && email.trim().length > 0 && password.length >= 8 && password === confirmPassword;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Use a password with at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }
    try {
      await signup({ name: name.trim(), email: email.trim(), password });
      navigate(path === "business" ? "/business" : "/profile", { state: path === "business" ? null : { onboarding: true, student: path === "student" } });
    } catch (requestError: any) {
      setError(requestError.response?.status === 409 ? "An account already exists for this email. Try signing in instead." : "We could not create your account. Check your details and try again.");
    }
  }

  return (
    <AuthFrame title="Create your CreditPath account" subtitle="Use demo details only. Your local sign-in is protected with a password and stays on this device.">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <fieldset>
          <legend className="label">What recommendations are you looking for?</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {([ ["student", "Student", "Build credit and explore starter cards"], ["personal", "Personal", "Compare everyday card options"], ["business", "Business", "Explore payments and business cards"] ] as const).map(([value, title, detail]) => (
              <label key={value} className={`cursor-pointer rounded-md border p-3 text-sm ${path === value ? "border-brand-600 bg-brand-50" : "border-line"}`}>
                <input className="mr-2" type="radio" name="recommendationPath" value={value} checked={path === value} onChange={() => setPath(value)} required />
                <span className="font-bold">{title}</span><span className="mt-1 block text-xs leading-5 text-muted">{detail}</span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">You can explore all sections later.</p>
        </fieldset>
        <Field label="Full name" value={name} onChange={setName} autoComplete="name" />
        <Field label="Email" value={email} onChange={setEmail} type="email" autoComplete="email" />
        <Field label="Password" value={password} onChange={setPassword} type="password" autoComplete="new-password" hint="At least 8 characters" error={passwordTooShort ? "Use at least 8 characters." : undefined} />
        <Field label="Confirm password" value={confirmPassword} onChange={setConfirmPassword} type="password" autoComplete="new-password" error={passwordsDoNotMatch ? "Passwords do not match." : undefined} />
        {error ? <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</div> : null}
        <button className="btn-primary w-full" type="submit" disabled={!canSubmit}>Create account</button>
      </form>
      <p className="mt-5 text-center text-sm text-muted">
        Already have an account? <Link className="font-semibold text-brand-700" to="/login">Login</Link>
      </p>
    </AuthFrame>
  );
}
