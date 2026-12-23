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
  const passwordTooShort = password.length > 0 && password.length < 8;
  const passwordsDoNotMatch = confirmPassword.length > 0 && password !== confirmPassword;
  const canSubmit = name.trim().length >= 2 && email.trim().length > 0 && password.length >= 8 && password === confirmPassword;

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
      navigate("/profile");
    } catch (requestError: any) {
      setError(requestError.response?.status === 409 ? "An account already exists for this email. Try signing in instead." : "We could not create your account. Check your details and try again.");
    }
  }

  return (
    <AuthFrame title="Create your CreditPath account" subtitle="Use demo details only. Your local sign-in is protected with a password and stays on this device.">
      <form className="space-y-4" onSubmit={handleSubmit}>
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
