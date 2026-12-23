import { useState } from "react";

type Goal = "payments" | "cards" | "accounting";
const tools: { name: string; category: Goal; label: string; description: string; consideration: string; url: string }[] = [
  { name: "Stripe Payments", category: "payments", label: "Accept payments", description: "Accept online payments, send invoices, and explore in-person checkout options.", consideration: "Compare transaction fees, payout timing, and supported payment methods for your business.", url: "https://stripe.com/en-ca/payments" },
  { name: "Square", category: "payments", label: "In-person & online", description: "Explore point-of-sale tools and online payment options for a storefront or service business.", consideration: "Check hardware costs, processing rates, and whether the features fit your sales channels.", url: "https://squareup.com/ca/en/payments" },
  { name: "Wealthsimple Business Visa", category: "cards", label: "Prepaid business card", description: "A prepaid card linked to a Wealthsimple Business Chequing account for business purchases.", consideration: "This is a prepaid card, not a credit card. Check business eligibility and current terms.", url: "https://www.wealthsimple.com/en-ca/business-visa-card" },
  { name: "Ramp", category: "cards", label: "Corporate spend management", description: "Explore corporate cards, expense tracking, and spending controls for a growing team.", consideration: "Availability and eligibility depend on the business and jurisdiction; confirm directly with Ramp.", url: "https://ramp.com/corporate-cards" },
  { name: "Sage Accounting", category: "accounting", label: "Accounting & invoices", description: "Explore invoicing, expense tracking, and cash-flow tools for a small business.", consideration: "Review plan pricing, integrations, and the features you need before choosing a subscription.", url: "https://www.sage.com/en-ca/accounting-software/" }
];
const goals: { id: Goal; title: string; detail: string }[] = [
  { id: "payments", title: "Get paid", detail: "Online checkout, invoices and in-person payments" },
  { id: "cards", title: "Manage spending", detail: "Business and corporate cards for purchases" },
  { id: "accounting", title: "Stay organized", detail: "Track expenses, invoices and cash flow" }
];

export function BusinessTools() {
  const [goal, setGoal] = useState<Goal>("payments");
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-lg bg-ink p-7 text-white md:p-10">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-300">CreditPath for business</p>
        <h1 className="mt-3 max-w-2xl text-3xl font-bold leading-tight md:text-4xl">Better tools for how your business moves money.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">Explore payment providers, business cards, and accounting tools. Choose what you want to improve and start with a few practical options.</p>
      </section>
      <section>
        <h2 className="text-xl font-bold">What are you looking to do?</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {goals.map((item) => <button key={item.id} type="button" onClick={() => setGoal(item.id)} aria-pressed={goal === item.id} className={`rounded-lg border p-5 text-left transition ${goal === item.id ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600" : "border-line bg-white hover:border-brand-600"}`}><span className="block font-bold text-ink">{item.title}</span><span className="mt-2 block text-sm leading-5 text-muted">{item.detail}</span></button>)}
        </div>
      </section>
      <section>
        <div className="flex flex-wrap items-end justify-between gap-2"><div><h2 className="text-xl font-bold">Explore your options</h2><p className="mt-1 text-sm text-muted">A starting point for research, not a personalized financial recommendation.</p></div><span className="text-xs text-muted">Provider information reviewed December 2026</span></div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">{tools.filter((tool) => tool.category === goal).map((tool) => <article key={tool.name} className="panel flex flex-col p-6"><span className="text-xs font-bold uppercase tracking-wide text-brand-700">{tool.label}</span><h3 className="mt-2 text-xl font-bold">{tool.name}</h3><p className="mt-3 text-sm leading-6 text-muted">{tool.description}</p><p className="mt-4 flex-1 rounded-md bg-slate-50 p-3 text-sm leading-6 text-ink"><strong>Before you choose:</strong> {tool.consideration}</p><a className="btn-secondary mt-5 self-start" href={tool.url} target="_blank" rel="noopener noreferrer">Explore on official site <span aria-hidden="true">↗</span></a></article>)}</div>
      </section>
      <div className="rounded-lg border border-line bg-white p-5 text-sm leading-6 text-muted"><strong className="text-ink">A good first step:</strong> List how you accept payments, what your team spends, and the tools you already use. Compare total costs and confirm current terms and Canadian availability with each provider. CreditPath does not process payments or share your data with these providers.</div>
    </div>
  );
}
