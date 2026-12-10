import { auth } from "@/services/auth";

const API_URL = (
  process.env.VUE_APP_API_URL || "http://localhost:3001/api"
).replace(/\/$/, "");

async function request(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (auth.token) headers.Authorization = `Bearer ${auth.token}`;

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 204) return null;
  let payload;
  try {
    payload = await response.json();
  } catch (error) {
    throw new Error("A API retornou uma resposta inválida.");
  }
  if (!response.ok) {
    if (response.status === 401 && auth.token) auth.clear();
    throw new Error(
      payload?.error?.message ||
        `Erro na comunicação com a API (${response.status}).`
    );
  }

  return payload;
}

export const api = {
  get: (path) => request(path),
  post: (path, data) =>
    request(path, { method: "POST", body: JSON.stringify(data) }),
  patch: (path, data) =>
    request(path, { method: "PATCH", body: JSON.stringify(data) }),
  delete: (path) => request(path, { method: "DELETE" }),
};

export { API_URL };
