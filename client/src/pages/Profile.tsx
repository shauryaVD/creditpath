import { useEffect, useState } from "react";
import { getProfile, saveProfile } from "../api";
import { useLocation, useNavigate } from "react-router-dom";

type ProfileForm = {
  income: string;
  student: boolean;
  carriesBalance: boolean;
  priority: "cashback" | "travel" | "low-interest" | "build-credit";
  creditScoreRange: "unknown" | "poor" | "fair" | "good" | "excellent";
  monthlyDebtPayment: string;
};

function cleanCurrencyInput(value: string) {
  return value.replace(/[^\d]/g, "").replace(/^0+(?=\d)/, "");
}

export function Profile() {
  const location = useLocation();
  const navigate = useNavigate();
  const onboarding = location.state as { onboarding?: boolean; student?: boolean } | null;
  const [form, setForm] = useState<ProfileForm>({
    income: "",
    student: onboarding?.student === true,
    carriesBalance: false,
    priority: "cashback" as const,
    creditScoreRange: "unknown" as const,
    monthlyDebtPayment: ""
  });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProfile().then((profile) => {
      if (profile) {
        setForm({
          income: String(profile.income),
          student: profile.student,
          carriesBalance: profile.carriesBalance,
          priority: profile.priority,
          creditScoreRange: profile.creditScoreRange,
          monthlyDebtPayment: String(profile.monthlyDebtPayment)
        });
      }
    });
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const income = Number(form.income);
    const monthlyDebtPayment = Number(form.monthlyDebtPayment || 0);

    if (form.income === "" || !Number.isSafeInteger(income) || income < 0 || !Number.isSafeInteger(monthlyDebtPayment) || monthlyDebtPayment < 0) {
      setError("Enter whole-dollar amounts of $0 or more.");
      return;
    }

    setSaving(true);
    try {
      await saveProfile({
        income,
        student: form.student,
        carriesBalance: form.carriesBalance,
        priority: form.priority,
        creditScoreRange: form.creditScoreRange,
        monthlyDebtPayment
      });
      if (onboarding?.onboarding) {
        navigate("/recommendations", { replace: true });
        return;
      }
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2000);
    } catch {
      setError("We could not save your profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="mt-1 text-sm text-muted">Basic financial context used for transparent card matching. Use demo values only.</p>
        {onboarding?.onboarding ? <p className="mt-2 text-sm font-semibold text-brand-700">Complete your profile to see your card recommendations.</p> : null}
      </div>
      <form className="panel space-y-5 p-5" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <label>
            <span className="label">Annual income</span>
            <input className="input mt-1" type="text" inputMode="numeric" pattern="[0-9]*" placeholder="60,000" value={form.income} onChange={(e) => setForm({ ...form, income: cleanCurrencyInput(e.target.value) })} required />
            <span className="mt-1 block text-xs text-muted">Whole dollars. Leading zeros are removed automatically.</span>
          </label>
          <label>
            <span className="label">Monthly debt payment</span>
            <input className="input mt-1" type="text" inputMode="numeric" pattern="[0-9]*" placeholder="0" value={form.monthlyDebtPayment} onChange={(e) => setForm({ ...form, monthlyDebtPayment: cleanCurrencyInput(e.target.value) })} />
            <span className="mt-1 block text-xs text-muted">Whole dollars per month. Leave blank if none.</span>
          </label>
          <label>
            <span className="label">Credit score range</span>
            <select className="input mt-1" value={form.creditScoreRange} onChange={(e) => setForm({ ...form, creditScoreRange: e.target.value as any })}>
              <option value="unknown">Unknown</option>
              <option value="poor">Poor</option>
              <option value="fair">Fair</option>
              <option value="good">Good</option>
              <option value="excellent">Excellent</option>
            </select>
          </label>
          <label>
            <span className="label">Primary card goal</span>
            <select className="input mt-1" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as any })}>
              <option value="cashback">Earn cashback</option>
              <option value="travel">Travel rewards</option>
              <option value="low-interest">Lower interest</option>
              <option value="build-credit">Build credit</option>
            </select>
          </label>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <label className="flex items-center gap-3 rounded-md border border-line p-3 text-sm font-semibold">
            <input type="checkbox" checked={form.student} onChange={(e) => setForm({ ...form, student: e.target.checked })} />
            I am a student or new credit builder
          </label>
          <label className="flex items-center gap-3 rounded-md border border-line p-3 text-sm font-semibold">
            <input type="checkbox" checked={form.carriesBalance} onChange={(e) => setForm({ ...form, carriesBalance: e.target.checked })} />
            I may carry a balance month to month
          </label>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-primary" type="submit" disabled={saving}>{saving ? "Saving…" : onboarding?.onboarding ? "See recommendations" : "Save profile"}</button>
          {saved ? <span className="text-sm font-semibold text-mint-700">Profile saved</span> : null}
        </div>
        {error ? <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</div> : null}
      </form>
    </div>
  );
}
