import axios from "axios";
import { useQuery } from "@tanstack/react-query";

export const API_URL = process.env.REACT_APP_BACKEND_URL;
export const api = axios.create({ baseURL: `${API_URL}/api` });

export const getToken = () => localStorage.getItem("db_admin_token");
export const setToken = (t) => (t ? localStorage.setItem("db_admin_token", t) : localStorage.removeItem("db_admin_token"));

api.interceptors.request.use((config) => {
  const t = getToken();
  if (t) config.headers.Authorization = `Bearer ${t}`;
  return config;
});

export function formatApiError(e) {
  const detail = e?.response?.data?.detail ?? e?.message;
  if (detail == null) return "Something went wrong. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) return detail.map((x) => (x && typeof x.msg === "string" ? x.msg : JSON.stringify(x))).join(", ");
  if (typeof detail.msg === "string") return detail.msg;
  return "Something went wrong. Please try again.";
}

const get = (url) => api.get(url).then((r) => r.data);
const stale5 = { staleTime: 5 * 60_000, refetchOnWindowFocus: false };

export const useSettings = () => useQuery({ queryKey: ["settings"], queryFn: () => get("/settings"), ...stale5 });
export const useServices = () => useQuery({ queryKey: ["services"], queryFn: () => get("/services"), ...stale5 });
export const useService = (slug) => useQuery({ queryKey: ["service", slug], queryFn: () => get(`/services/${slug}`), enabled: !!slug });
export const useIndustries = () => useQuery({ queryKey: ["industries"], queryFn: () => get("/industries"), ...stale5 });
export const useIndustry = (slug) => useQuery({ queryKey: ["industry", slug], queryFn: () => get(`/industries/${slug}`), enabled: !!slug });
export const usePortfolio = () => useQuery({ queryKey: ["portfolio"], queryFn: () => get("/portfolio"), ...stale5 });
export const useFaqs = () => useQuery({ queryKey: ["faqs"], queryFn: () => get("/faqs"), ...stale5 });
export const useBlog = () => useQuery({ queryKey: ["blog"], queryFn: () => get("/blog"), ...stale5 });
export const usePost = (slug) => useQuery({ queryKey: ["post", slug], queryFn: () => get(`/blog/${slug}`), enabled: !!slug });

export const SUBMIT_LEAD = async (data) => (await api.post("/leads", data)).data;
