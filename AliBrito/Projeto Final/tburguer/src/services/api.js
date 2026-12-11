const configuredApiUrl = (process.env.VUE_APP_API_URL || "")
  .trim()
  .replace(/\/+$/, "");
const API_URL = configuredApiUrl || "http://localhost:3000";
const IS_PRODUCTION = process.env.NODE_ENV === "production";

function isLocalUrl(url) {
  return /^https?:\/\/(localhost|127(?:\.\d{1,3}){3})(:\d+)?(?:\/|$)/i.test(
    url
  );
}

export async function apiRequest(path, options = {}) {
  if (IS_PRODUCTION && (!configuredApiUrl || isLocalUrl(API_URL))) {
    throw new Error(
      "A API não está configurada para produção. Defina VUE_APP_API_URL na Vercel com a URL pública do serviço da API e faça um novo deploy."
    );
  }

  const headers = { ...options.headers };
  if (options.body) {
    headers["Content-Type"] = "application/json";
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Falha ao conectar à API. Confira se VUE_APP_API_URL contém a URL pública correta e se a API está disponível e aceita requisições do site."
      );
    }
    throw error;
  }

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
