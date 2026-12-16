const rawEnvUrl = (process.env.VUE_APP_API_BASE_URL || "").trim();
const sanitizedEnvUrl = rawEnvUrl.replace(/\/+$/, "");

export const API_BASE_URL =
  sanitizedEnvUrl ||
  (process.env.NODE_ENV === "development" ? "http://localhost:3000" : "");

async function request(endpoint, options = {}) {
  if (!API_BASE_URL) {
    throw new Error(
      "Endereço da API não configurado. Defina a variável VUE_APP_API_BASE_URL."
    );
  }

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(options.headers || {}),
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${normalizedEndpoint}`, {
      ...options,
      headers,
    });
  } catch (networkError) {
    throw new Error(
      "Não foi possível conectar ao servidor da API. Verifique se o serviço está ativo."
    );
  }

  if (!response.ok) {
    let errorDetail = `Erro HTTP ${response.status}`;
    try {
      const data = await response.json();
      if (data && data.message) {
        errorDetail = data.message;
      }
    } catch (_) {
      // Ignora caso a resposta de erro não possua JSON válido
    }
    throw new Error(errorDetail);
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export const apiService = {
  getMenu() {
    return request("/menu");
  },
  getTiposRecipientes() {
    return request("/tipos_recipientes");
  },
  getOpcionais() {
    return request("/opcionais");
  },
  getPedidos() {
    return request("/pedidos");
  },
  getStatusPedido() {
    return request("/status_pedido");
  },
  criarPedido(payload) {
    return request("/pedidos", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  atualizarStatusPedido(id, statusId) {
    return request(`/pedidos/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ statusId: Number(statusId) }),
    });
  },
  deletarPedido(id) {
    return request(`/pedidos/${id}`, {
      method: "DELETE",
    });
  },
};
