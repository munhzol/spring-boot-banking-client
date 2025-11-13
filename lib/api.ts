const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const api = async (url: string, options: RequestInit = {}) => {
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  let finalUrl = url.startsWith("http")
    ? url
    : `${BASE_URL}/${url.replace(/^\/+/, "")}`;

  const res = await fetch(finalUrl, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

//   if (!res.ok) {
//     // энд алдааг нэг цэгээс барина
//     const errorBody = await res.text().catch(() => "");
//     console.error("API error:", res.status, errorBody);
//     throw new Error(`API error ${res.status}`);
//   }

  return res;
};

/* 
import { api } from "@/lib/api";

const res = await api("auth/login", {
  method: "POST",
  body: JSON.stringify({ email, password }),
});


await api("/auth/login", { method: "GET" });

*/

export const apiJson = async <T>(url: string, options: RequestInit = {}) => {
  const res = await api(url, options);
  return (await res.json()) as T;
};
export default api;

/*

const data = await apiJson<LoginResponse>("auth/login", {
  method: "POST",
  body: JSON.stringify({ email, password }),
});

*/
