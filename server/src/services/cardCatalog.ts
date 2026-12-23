import { CardProductMatch, CardType, Profile, SpendingCategory, SpendingSummary } from "../types";

type RewardRates = Partial<Record<SpendingCategory, number>> & { default: number };

interface CardProduct {
  id: string;
  issuer: string;
  name: string;
  network: string;
  cardType: CardType;
  annualFee: number;
  purchaseRateLabel: string;
  bestFor: string;
  rewardSummary: string;
  applyUrl: string;
  officialUrl: string;
  sourceLabel: string;
  sourceVerifiedAt: string;
  imageUrl?: string;
  badges: string[];
  art: {
    tone: "blue" | "orange" | "gold" | "black" | "slate" | "red";
    last4: string;
  };
  rewardRates?: RewardRates;
  noFee?: boolean;
  studentFriendly?: boolean;
  lowInterest?: boolean;
  premium?: boolean;
}

const SOURCE_VERIFIED_AT = "2026-12-23";

const cards: CardProduct[] = [
  {
    id: "amex-cobalt",
    issuer: "American Express",
    name: "Cobalt Card",
    network: "American Express",
    cardType: "Travel Rewards",
    annualFee: 191.88,
    purchaseRateLabel: "21.99% purchases",
    bestFor: "Dining, groceries, streaming, travel redemptions",
    rewardSummary: "High points value on eats and drinks, streaming, transit, gas, and travel.",
    applyUrl: "https://www.americanexpress.com/en-ca/credit-cards/cobalt-card/",
    officialUrl: "https://www.americanexpress.com/en-ca/credit-cards/cobalt-card/",
    sourceLabel: "American Express Canada",
    sourceVerifiedAt: SOURCE_VERIFIED_AT,
    imageUrl: "/cards/amex-cobalt.png",
    badges: ["Premium rewards", "Travel transfer value", "High food earn"],
    art: { tone: "black", last4: "7997" },
    rewardRates: {
      Groceries: 0.05,
      Dining: 0.05,
      Subscriptions: 0.03,
      Gas: 0.02,
      Transportation: 0.02,
      Travel: 0.02,
      Entertainment: 0.01,
      Rent: 0.01,
      Other: 0.01,
      default: 0.01
    },
    premium: true
  },
  {
    id: "scotia-gold-amex",
    issuer: "Scotiabank",
    name: "Gold American Express Card",
    network: "American Express",
    cardType: "Travel Rewards",
    annualFee: 120,
    purchaseRateLabel: "21.99% purchases",
    bestFor: "Groceries, dining, entertainment, gas, transit, no foreign transaction fee positioning",
    rewardSummary: "Scene+ points with elevated earn on grocery, dining, entertainment, gas, transit, and streaming categories.",
    applyUrl: "https://www.scotiabank.com/ca/en/personal/credit-cards/american-express/gold-card.html",
    officialUrl: "https://www.scotiabank.com/ca/en/personal/credit-cards/american-express/gold-card.html",
    sourceLabel: "Scotiabank",
    sourceVerifiedAt: SOURCE_VERIFIED_AT,
    imageUrl: "/cards/scotia-gold-amex.png",
    badges: ["Travel rewards", "Scene+ points", "Strong grocery fit"],
    art: { tone: "gold", last4: "1120" },
    rewardRates: {
      Groceries: 0.06,
      Dining: 0.05,
      Entertainment: 0.05,
      Gas: 0.03,
      Transportation: 0.03,
      Subscriptions: 0.03,
      Travel: 0.01,
      Rent: 0.01,
      Other: 0.01,
      default: 0.01
    },
    premium: true
  },
  {
    id: "tangerine-money-back",
    issuer: "Tangerine",
    name: "Money-Back Credit Card",
    network: "Mastercard",
    cardType: "Cashback",
    annualFee: 0,
    purchaseRateLabel: "Check issuer disclosure",
    bestFor: "No-fee category cashback you can customize",
    rewardSummary: "2% cash back in up to three selected categories and 0.5% on everything else.",
    applyUrl: "https://www.tangerine.ca/en/personal/spend/credit-cards/money-back-credit-card",
    officialUrl: "https://www.tangerine.ca/en/personal/spend/credit-cards/money-back-credit-card",
    sourceLabel: "Tangerine",
    sourceVerifiedAt: SOURCE_VERIFIED_AT,
    imageUrl: "/cards/tangerine-money-back.png",
    badges: ["No annual fee", "Custom categories", "Cash back"],
    art: { tone: "orange", last4: "2005" },
    noFee: true,
    studentFriendly: true
  },
  {
    id: "bmo-cashback-mastercard",
    issuer: "BMO",
    name: "CashBack Mastercard",
    network: "Mastercard",
    cardType: "Cashback",
    annualFee: 0,
    purchaseRateLabel: "Check issuer disclosure",
    bestFor: "Groceries with no annual fee",
    rewardSummary: "3% cash back on groceries, 1% on recurring bill payments, and 0.5% on other purchases.",
    applyUrl: "https://www.bmo.com/main/personal/credit-cards/bmo-cashback-mastercard/",
    officialUrl: "https://www.bmo.com/main/personal/credit-cards/bmo-cashback-mastercard/",
    sourceLabel: "BMO",
    sourceVerifiedAt: SOURCE_VERIFIED_AT,
    imageUrl: "/cards/bmo-cashback-mastercard.webp",
    badges: ["No annual fee", "Grocery cashback", "Simple rewards"],
    art: { tone: "blue", last4: "0301" },
    rewardRates: {
      Groceries: 0.03,
      Subscriptions: 0.01,
      Dining: 0.005,
      Gas: 0.005,
      Transportation: 0.005,
      Entertainment: 0.005,
      Travel: 0.005,
      Rent: 0.005,
      Other: 0.005,
      default: 0.005
    },
    noFee: true,
    studentFriendly: true
  },
  {
    id: "rbc-ion-visa",
    issuer: "RBC",
    name: "ION Visa",
    network: "Visa",
    cardType: "Student Starter",
    annualFee: 0,
    purchaseRateLabel: "20.99% purchases",
    bestFor: "Students, newcomers, and no-fee rewards",
    rewardSummary: "No annual fee with elevated Avion points on groceries, gas, rideshare, streaming, and more.",
    applyUrl: "https://www.rbcroyalbank.com/credit-cards/rewards/rbc-ion-visa.html",
    officialUrl: "https://www.rbcroyalbank.com/credit-cards/rewards/rbc-ion-visa.html",
    sourceLabel: "RBC Royal Bank",
    sourceVerifiedAt: SOURCE_VERIFIED_AT,
    imageUrl: "/cards/rbc-ion-visa.webp",
    badges: ["No annual fee", "Build credit", "Avion points"],
    art: { tone: "slate", last4: "1400" },
    rewardRates: {
      Groceries: 0.0107,
      Dining: 0.0107,
      Gas: 0.0107,
      Transportation: 0.0107,
      Entertainment: 0.0107,
      Subscriptions: 0.0107,
      Travel: 0.0071,
      Rent: 0.0071,
      Other: 0.0071,
      default: 0.0071
    },
    noFee: true,
    studentFriendly: true
  },
  {
    id: "mbna-true-line",
    issuer: "MBNA",
    name: "True Line Mastercard",
    network: "Mastercard",
    cardType: "Low Interest",
    annualFee: 0,
    purchaseRateLabel: "12.99% purchases",
    bestFor: "Reducing interest cost if you may carry a balance",
    rewardSummary: "Low ongoing purchase interest focus instead of rewards optimization.",
    applyUrl: "https://www.mbna.ca/en/credit-cards/low-interest",
    officialUrl: "https://www.mbna.ca/en/credit-cards/low-interest",
    sourceLabel: "MBNA Canada",
    sourceVerifiedAt: SOURCE_VERIFIED_AT,
    imageUrl: "/cards/mbna-true-line.png",
    badges: ["No annual fee", "Low interest", "Balance focus"],
    art: { tone: "red", last4: "1299" },
    noFee: true,
    lowInterest: true
  }
];

export function rankCardProducts(
  profile: Profile | null,
  spending: SpendingSummary,
  recommendedPath: CardType
): CardProductMatch[] {
  return cards
    .map((card) => buildMatch(card, profile, spending, recommendedPath))
    .sort((a, b) => b.matchScore - a.matchScore || b.estimatedAnnualValue - a.estimatedAnnualValue);
}

function buildMatch(
  card: CardProduct,
  profile: Profile | null,
  spending: SpendingSummary,
  recommendedPath: CardType
): CardProductMatch {
  const estimatedAnnualRewards = estimateAnnualRewards(card, spending);
  const estimatedInterestSavings = estimateInterestSavings(card, profile);
  const estimatedAnnualValue = round(estimatedAnnualRewards + estimatedInterestSavings - card.annualFee);
  const fitReasons = buildFitReasons(card, profile, spending, recommendedPath, estimatedAnnualValue);
  const matchScore = scoreCard(card, profile, spending, recommendedPath, estimatedAnnualValue);

  return {
    id: card.id,
    issuer: card.issuer,
    name: card.name,
    network: card.network,
    cardType: card.cardType,
    annualFee: card.annualFee,
    purchaseRateLabel: card.purchaseRateLabel,
    bestFor: card.bestFor,
    rewardSummary: card.rewardSummary,
    applyUrl: card.applyUrl,
    officialUrl: card.officialUrl,
    sourceLabel: card.sourceLabel,
    sourceVerifiedAt: card.sourceVerifiedAt,
    imageUrl: card.imageUrl,
    badges: card.badges,
    art: card.art,
    matchScore,
    estimatedAnnualRewards: round(estimatedAnnualRewards),
    estimatedInterestSavings: round(estimatedInterestSavings),
    estimatedAnnualValue,
    fitReasons,
    caution:
      "Estimate only. CreditPath does not guarantee approval, rates, rewards, or offer availability. Confirm terms on the issuer site before applying."
  };
}

function estimateAnnualRewards(card: CardProduct, spending: SpendingSummary) {
  if (card.lowInterest) return 0;

  const monthCount = Math.max(spending.monthlyTrend.length, 1);
  if (card.id === "tangerine-money-back") {
    const topCategories = spending.categoryTotals.slice(0, 3).map((item) => item.category);
    const selected = topCategories.length ? topCategories : (["Groceries", "Dining", "Gas"] as SpendingCategory[]);
    return spending.categoryTotals.reduce((sum, item) => {
      const monthlyAmount = item.total / monthCount;
      const rate = selected.includes(item.category) ? 0.02 : 0.005;
      return sum + monthlyAmount * rate * 12;
    }, 0);
  }

  const rates = card.rewardRates;
  if (!rates) return 0;

  return spending.categoryTotals.reduce((sum, item) => {
    const monthlyAmount = item.total / monthCount;
    const rate = rates[item.category] ?? rates.default;
    return sum + monthlyAmount * rate * 12;
  }, 0);
}

function estimateInterestSavings(card: CardProduct, profile: Profile | null) {
  if (!card.lowInterest || !profile?.carriesBalance) return 0;
  const balanceProxy = Math.max(profile.monthlyDebtPayment * 6, 750);
  return balanceProxy * 0.09;
}

function scoreCard(
  card: CardProduct,
  profile: Profile | null,
  spending: SpendingSummary,
  recommendedPath: CardType,
  estimatedAnnualValue: number
) {
  let score = 52;
  if (card.cardType === recommendedPath) score += 20;
  if (card.noFee) score += 6;
  if (card.studentFriendly && (!profile || profile.student || profile.priority === "build-credit")) score += 18;
  if (card.lowInterest && (profile?.carriesBalance || profile?.priority === "low-interest")) score += 28;
  if (card.premium && profile && profile.income >= 55000 && !profile.carriesBalance) score += 8;
  if (card.premium && (!profile || profile.income < 35000 || profile.creditScoreRange === "poor")) score -= 14;
  if (card.annualFee > 0 && estimatedAnnualValue < 25) score -= 18;
  if (estimatedAnnualValue < 0) score -= 18;
  if (spending.topCategory === "Travel" && card.cardType === "Travel Rewards") score += 8;
  if (["Groceries", "Gas", "Dining"].includes(spending.topCategory ?? "") && card.cardType === "Cashback") score += 8;
  score += Math.max(-14, Math.min(24, estimatedAnnualValue / 10));
  return Math.round(Math.max(0, Math.min(99, score)));
}

function buildFitReasons(
  card: CardProduct,
  profile: Profile | null,
  spending: SpendingSummary,
  recommendedPath: CardType,
  estimatedAnnualValue: number
) {
  const reasons: string[] = [];

  if (card.cardType === recommendedPath) {
    reasons.push(`Matches your ${recommendedPath.toLowerCase()} card path.`);
  }
  if (card.noFee) {
    reasons.push("No annual fee keeps the break-even point low.");
  }
  if (spending.topCategory) {
    reasons.push(`${spending.topCategory} is your strongest tracked spending signal.`);
  }
  if (card.lowInterest && profile?.carriesBalance) {
    reasons.push("Prioritizes lower interest cost because you may carry a balance.");
  }
  if (estimatedAnnualValue > 0) {
    reasons.push(`Estimated tracked-spend value is about $${estimatedAnnualValue.toFixed(0)} per year after fees.`);
  }
  if (card.premium && estimatedAnnualValue <= 0) {
    reasons.push("Premium fee may need more monthly spend to justify.");
  }

  return [...new Set(reasons)].slice(0, 4);
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}
