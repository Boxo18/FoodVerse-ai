const BASE = (import.meta.env.VITE_API_URL || "http://localhost:8000") + "/api";

async function request(path, options) {
  const res = await fetch(BASE + path, options);
  if (!res.ok) {
    let detail = res.statusText;
    try { detail = (await res.json()).detail || detail; } catch { /* keep statusText */ }
    throw new Error(typeof detail === "string" ? detail : JSON.stringify(detail));
  }
  return res.json();
}

const form = (obj) => {
  const f = new FormData();
  Object.entries(obj).forEach(([k, v]) => v != null && v !== "" && f.append(k, v));
  return f;
};

export const api = {
  recognize: (image, note) => request("/recognize", { method: "POST", body: form({ image, note }) }),
  freshness: (image) => request("/freshness", { method: "POST", body: form({ image }) }),
  hygiene: (video) => request("/hygiene", { method: "POST", body: form({ video }) }),
  cook: (requestText, image) => request("/cook", { method: "POST", body: form({ request: requestText, image }) }),
  mealplan: (profile) => request("/mealplan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(profile) }),
  profile: () => request("/profile"),
  query: (question, audio) => request("/query", { method: "POST", body: form({ question, audio }) }),
  insights: (ai = false) => request(`/insights?ai=${ai}`),
};
