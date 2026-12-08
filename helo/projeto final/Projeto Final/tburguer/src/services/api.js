// Centraliza as chamadas HTTP para a API.
// A URL base vem do arquivo .env (VUE_APP_API_BASE_URL), assim trocar
// entre json-server local, json-server publicado ou backend próprio
// é só mudar uma variável de ambiente.
const BASE_URL = process.env.VUE_APP_API_BASE_URL;

async function request(caminho, opcoes = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${caminho}`, {
      headers: { "Content-Type": "application/json" },
      ...opcoes,
    });
  } catch (e) {
    throw new Error(
      "Não foi possível conectar ao servidor. Verifique se a API está no ar."
    );
  }

  if (!response.ok) {
    let mensagem = `Erro ${response.status} ao acessar ${caminho}`;
    try {
      const corpo = await response.json();
      if (corpo && corpo.erro) mensagem = corpo.erro;
    } catch (e) {
      // resposta sem JSON: mantém a mensagem padrão
    }
    throw new Error(mensagem);
  }

  // DELETE pode responder sem corpo
  const texto = await response.text();
  return texto ? JSON.parse(texto) : null;
}

export default {
  get: (caminho) => request(caminho),
  post: (caminho, dados) =>
    request(caminho, { method: "POST", body: JSON.stringify(dados) }),
  patch: (caminho, dados) =>
    request(caminho, { method: "PATCH", body: JSON.stringify(dados) }),
  delete: (caminho) => request(caminho, { method: "DELETE" }),
};
