import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { getRecommendation, getTransactions } from "../api";
import { CategoryChart, MonthlyTrendChart } from "../ui/Charts";
import { StatCard } from "../ui/StatCard";
import { Recommendation, SpendingSummary, Transaction } from "../types";

export function Dashboard() {
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [summary, setSummary] = useState<SpendingSummary | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  async function loadDashboard() {
    setIsLoading(true);
    setLoadError(false);

    try {
      const [rec, tx] = await Promise.all([getRecommendation(), getTransactions()]);
      setRecommendation(rec.recommendation);
      setSummary(tx.summary);
      setTransactions(tx.transactions.slice(0, 5));
    } catch {
      // Keep a failed refresh from presenting stale recommendation or spending data as current.
      setRecommendation(null);
      setSummary(null);
      setTransactions([]);
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadDashboard();
  }, []);

  const cardLabel = isLoading ? "Loading" : loadError ? "Unavailable" : recommendation?.cardType ?? "Profile needed";
  const eligibilityLabel = isLoading ? "Checking" : loadError ? "Unavailable" : recommendation ? "Review ready" : "Incomplete";

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Eligibility, recommendations, and spending signals for a demo Canadian card user.</p>
        </div>
        <div className="rounded-md bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-600">Demo decisioning only</div>
      </div>

      {loadError ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700" role="alert">
          <span>We could not load your dashboard. Your profile and transactions have not changed.</span>
          <button className="font-bold underline" type="button" onClick={() => void loadDashboard()}>Try again</button>
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Recommended card" value={cardLabel} helper={recommendation ? `${recommendation.confidence}% rule confidence` : isLoading ? "Checking your profile" : loadError ? "Recommendation service unavailable" : "Complete your profile"} />
        <StatCard label="Monthly spend" value={isLoading ? "Loading" : loadError ? "Unavailable" : `$${(summary?.monthlyTotal ?? 0).toFixed(2)}`} helper="Latest tracked month" />
        <StatCard label="Top category" value={isLoading ? "Loading" : loadError ? "Unavailable" : summary?.topCategory ?? "No data"} helper="Based on uploaded transactions" />
        <StatCard label="Eligibility estimate" value={eligibilityLabel} helper="Not an approval guarantee" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="panel p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">Spending by category</h2>
              <p className="text-sm text-muted">Used by the recommendation engine for reward fit.</p>
            </div>
          </div>
          <CategoryChart data={summary?.categoryTotals ?? []} />
        </section>

        <section className="panel p-5">
          <h2 className="text-lg font-bold">Why this card</h2>
          <div className="mt-4 space-y-3">
            {(recommendation?.reasons ?? [isLoading ? "Checking your profile and spending signals." : loadError ? "Retry when the recommendation service is available." : "Complete your profile to unlock a card recommendation."]).map((reason) => (
              <div className="flex gap-3 rounded-md bg-brand-50 p-3 text-sm text-ink" key={reason}>
                <CheckCircle2 className="mt-0.5 text-brand-700" size={18} />
                <span>{reason}</span>
              </div>
            ))}
            {summary?.unusualAlert ? (
              <div className="flex gap-3 rounded-md bg-amber-50 p-3 text-sm text-amber-600">
                <AlertTriangle className="mt-0.5" size={18} />
                <span>{summary.unusualAlert}</span>
              </div>
            ) : null}
          </div>
        </section>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="panel p-5">
          <h2 className="text-lg font-bold">Monthly spending trend</h2>
          <MonthlyTrendChart data={summary?.monthlyTrend ?? []} />
        </section>
        <section className="panel p-5">
          <h2 className="text-lg font-bold">Recent transactions</h2>
          <div className="mt-3 divide-y divide-line">
            {transactions.map((tx) => (
              <div className="grid grid-cols-[1fr_auto] gap-3 py-3" key={tx.id}>
                <div>
                  <div className="text-sm font-semibold">{tx.merchant}</div>
                  <div className="text-xs text-muted">{tx.date} · {tx.category}</div>
                </div>
                <div className="text-sm font-bold">${tx.amount.toFixed(2)}</div>
              </div>
            ))}
            {transactions.length === 0 ? <div className="py-6 text-sm text-muted">No transactions yet.</div> : null}
          </div>
        </section>
      </div>
    </div>
  );
}
