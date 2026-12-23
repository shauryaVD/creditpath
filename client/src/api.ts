import axios from "axios";
import { Profile, Recommendation, SpendingSummary, Transaction, User } from "./types";

export const api = axios.create({
  baseURL: "/api"
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && window.location.pathname !== "/login") {
      localStorage.removeItem("creditpath_user");
      localStorage.removeItem("creditpath_token");
      window.location.assign("/login");
    }
    return Promise.reject(error);
  }
);

export function setAuthToken(token: string | null) {
  if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`;
  else delete api.defaults.headers.common.Authorization;
}

export async function signup(input: { name: string; email: string; password: string }) {
  const { data } = await api.post<{ user: User; token: string }>("/auth/signup", input);
  return data;
}

export async function login(input: { email: string; password: string }) {
  const { data } = await api.post<{ user: User; token: string }>("/auth/login", input);
  return data;
}

export async function getProfile() {
  const { data } = await api.get<{ profile: Profile | null }>("/profile");
  return data.profile;
}

export async function saveProfile(input: Omit<Profile, "id" | "userId">) {
  const { data } = await api.put<{ profile: Profile }>("/profile", input);
  return data.profile;
}

export async function getTransactions() {
  const { data } = await api.get<{ transactions: Transaction[]; summary: SpendingSummary }>("/transactions");
  return data;
}

export async function addTransaction(input: Omit<Transaction, "id" | "userId">) {
  const { data } = await api.post<{ transaction: Transaction }>("/transactions", input);
  return data.transaction;
}

export async function deleteTransaction(id: number) {
  await api.delete(`/transactions/${id}`);
}

export async function uploadTransactions(transactions: Array<Omit<Transaction, "id" | "userId">>) {
  const { data } = await api.post<{ transactions: Transaction[]; summary: SpendingSummary }>("/transactions/bulk", {
    transactions
  });
  return data;
}

export async function getRecommendation() {
  const { data } = await api.get<{ recommendation: Recommendation; spending: SpendingSummary }>("/recommendations");
  return data;
}

export async function getAdminMetrics() {
  const { data } = await api.get<{
    totalUsers: number;
    totalTransactions: number;
    mostRecommendedCardType: string;
    averageMonthlySpending: number;
    topSpendingCategory: string | null;
    categoryTotals: Array<{ category: string; total: number }>;
  }>("/admin/metrics");
  return data;
}
