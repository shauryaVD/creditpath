import { useEffect, useState } from "react";
import { getRecommendation } from "../api";
import { CardProductMatch, Recommendation, SpendingSummary } from "../types";

export function Recommendations() {
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [spending, setSpending] = useState<SpendingSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  async function loadRecommendation() {
    setIsLoading(true);
    setLoadError(false);

    try {
      const data = await getRecommendation();
      setRecommendation(data.recommendation);
      setSpending(data.spending);
    } catch {
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadRecommendation();
  }, []);

  const topCard = recommendation?.cards?.[0] ?? null;
  const monthlySpend = spending?.monthlyTotal ?? 0;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h1 className="text-3xl font-bold">Card Marketplace</h1>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">
            Credit Karma-style card matching for Canada, without asking for a SIN. CreditPath ranks cards from your profile and demo spending, then sends you to official issuer pages when you are ready to apply.
          </p>
        </div>
        <div className="rounded-md border border-mint-600/20 bg-mint-50 px-4 py-3 text-sm font-semibold text-mint-700">
          No SIN collected. Demo estimates only.
        </div>
      </div>

      <section className="panel overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1fr_1.15fr]">
          <div className="bg-ink p-8 text-white">
            <div className="text-sm font-semibold text-slate-300">Best current match</div>
            <div className="mt-4 text-4xl font-bold">
              {topCard ? topCard.name : isLoading ? "Loading matches" : loadError ? "Matches unavailable" : recommendation?.cardType ?? "Profile needed"}
            </div>
            <div className="mt-4 text-sm leading-6 text-slate-300">
              {topCard?.issuer ?? (isLoading ? "Checking your profile" : loadError ? "Recommendation service" : "Complete your profile")} · {topCard?.network ?? "Transparent card path"}
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Metric label="Match score" value={`${topCard?.matchScore ?? recommendation?.confidence ?? 0}%`} />
              <Metric label="Estimated annual value" value={`$${(topCard?.estimatedAnnualValue ?? 0).toFixed(0)}`} />
            </div>
            {topCard ? <CardArt card={topCard} featured /> : null}
          </div>
          <div className="p-6">
            {loadError ? (
              <div className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700" role="alert">
                We could not load your ranked cards. Your profile has not changed. <button className="ml-1 font-bold underline" type="button" onClick={() => void loadRecommendation()}>Try again</button>
              </div>
            ) : null}
            <h2 className="text-lg font-bold">Why this recommendation</h2>
            <div className="mt-4 space-y-3">
              {(recommendation?.reasons ?? []).map((reason) => (
                <div className="rounded-md border border-line bg-white p-3 text-sm" key={reason}>{reason}</div>
              ))}
            </div>
            {topCard ? (
              <div className="mt-5 rounded-md bg-brand-50 p-4">
                <div className="text-sm font-bold text-brand-700">{topCard.rewardSummary}</div>
                <div className="mt-2 text-sm leading-6 text-muted">
                  Estimated from ${monthlySpend.toFixed(2)} in latest tracked monthly spend and your category mix. Annual fees are included where applicable.
                </div>
              </div>
            ) : null}
            <h2 className="mt-6 text-lg font-bold">Credit readiness tips</h2>
            <ul className="mt-3 space-y-2">
              {(recommendation?.readinessTips ?? []).map((tip) => (
                <li className="rounded-md bg-mint-50 p-3 text-sm text-mint-700" key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="panel p-5">
        <div className="grid gap-4 md:grid-cols-4">
          <Metric label="Card path" value={recommendation?.cardType ?? (isLoading ? "Loading" : loadError ? "Unavailable" : "Profile needed")} light />
          <Metric label="Monthly spend" value={`$${monthlySpend.toFixed(2)}`} light />
          <Metric label="Top category" value={spending?.topCategory ?? "No data"} light />
          <Metric label="Cards ranked" value={`${recommendation?.cards?.length ?? 0}`} light />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-bold">Cards ranked for you</h2>
            <p className="mt-1 text-sm text-muted">Official issuer card artwork and apply links. No affiliate redirects in this MVP.</p>
          </div>
          <div className="text-sm font-semibold text-muted">Issuer artwork refreshed {topCard?.sourceVerifiedAt ?? "2026-12-23"}</div>
        </div>
        <div className="grid gap-4 xl:grid-cols-2">
          {isLoading ? <div className="rounded-md border border-line bg-white p-5 text-sm text-muted">Loading ranked card matches…</div> : null}
          {(recommendation?.cards ?? []).map((card, index) => <CardResult card={card} rank={index + 1} key={card.id} />)}
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value, light = false }: { label: string; value: string; light?: boolean }) {
  return (
    <div className={light ? "rounded-md border border-line bg-white p-3" : "rounded-md bg-white/10 p-3"}>
      <div className={light ? "label" : "text-xs font-semibold uppercase tracking-normal text-slate-300"}>{label}</div>
      <div className={light ? "mt-1 text-xl font-bold text-ink" : "mt-1 text-xl font-bold text-white"}>{value}</div>
    </div>
  );
}

function CardResult({ card, rank }: { card: CardProductMatch; rank: number }) {
  return (
    <article className="panel overflow-hidden">
      <div className="grid gap-0 md:grid-cols-[260px_1fr]">
        <div className="bg-[#f3f6fa] p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-md bg-white px-2 py-1 text-xs font-bold text-muted">#{rank} match</span>
            <span className="rounded-md bg-brand-50 px-2 py-1 text-xs font-bold text-brand-700">{card.matchScore}% fit</span>
          </div>
          <CardArt card={card} />
            <div className="mt-3 text-center text-xs font-medium text-muted">Official {card.issuer} card artwork</div>
        </div>
        <div className="space-y-4 p-5">
          <div>
            <div className="text-sm font-semibold text-muted">{card.issuer} · {card.network}</div>
            <h3 className="mt-1 text-xl font-bold">{card.name}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{card.bestFor}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <MiniStat label="Annual fee" value={card.annualFee ? `$${card.annualFee.toFixed(0)}` : "$0"} />
            <MiniStat label="Est. value" value={`$${card.estimatedAnnualValue.toFixed(0)}`} />
            <MiniStat label="Purchase rate" value={card.purchaseRateLabel} />
          </div>

          <div className="flex flex-wrap gap-2">
            {card.badges.map((badge) => (
              <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-ink" key={badge}>{badge}</span>
            ))}
          </div>

          <div className="space-y-2">
            {card.fitReasons.map((reason) => (
              <div className="rounded-md bg-mint-50 p-3 text-sm text-mint-700" key={reason}>{reason}</div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a className="btn-primary" href={card.applyUrl} target="_blank" rel="noreferrer">Apply on issuer site</a>
            <a className="btn-secondary" href={card.officialUrl} target="_blank" rel="noreferrer">View terms</a>
          </div>
          <p className="text-xs leading-5 text-muted">{card.caution}</p>
        </div>
      </div>
    </article>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line p-3">
      <div className="label">{label}</div>
      <div className="mt-1 text-sm font-bold">{value}</div>
    </div>
  );
}

function CardArt({ card, featured = false }: { card: CardProductMatch; featured?: boolean }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (card.imageUrl && !imageFailed) {
    return (
      <div className={`card-photo ${featured ? "mt-8" : ""}`}>
        <img src={card.imageUrl} alt={`${card.issuer} ${card.name} card`} loading={featured ? "eager" : "lazy"} decoding="async" onError={() => setImageFailed(true)} />
      </div>
    );
  }

  return (
    <div className={`card-image-unavailable ${featured ? "mt-8" : ""}`}>
      <div className="text-sm font-bold text-ink">Issuer card image unavailable</div>
      <div className="mt-1 text-sm text-muted">View the current product design on the issuer site.</div>
    </div>
  );
}
