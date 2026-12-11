const API_URL = (process.env.VUE_APP_API_URL || "http://localhost:3000").replace(
  /\/+$/,
  ""
);

export async function apiRequest(path, options = {}) {
  const headers = { ...options.headers };
  if (options.body) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (!response.ok) {
    let detail = "";
    try {
      detail = await response.text();
    } catch (error) {
      detail = "";
    }
    throw new Error(
      detail || `A API respondeu com o status ${response.status}.`
    );
  }

  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export function getApiErrorMessage(error) {
  return error instanceof Error
    ? error.message
    : "Não foi possível concluir a solicitação.";
}
