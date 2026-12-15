// Todas as chamadas HTTP do projeto passam por aqui.
// A URL da API vem do arquivo .env (VUE_APP_API_BASE_URL), então o mesmo código
// funciona com o json-server local, com o backend local e com a API publicada.
const API_URL = process.env.VUE_APP_API_BASE_URL;

async function requisicao(caminho, opcoes = {}) {
  let resposta;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      headers: { "Content-Type": "application/json" },
      ...opcoes,
    });
  } catch (erro) {
    // fetch só cai aqui quando nem consegue falar com o servidor (API fora do ar, sem internet...)
    throw new Error(
      "Não foi possível conectar à API. Verifique se o servidor está rodando."
    );
  }

  if (!resposta.ok) {
    let mensagem = `Erro ${resposta.status} ao acessar ${caminho}`;
    try {
      const corpo = await resposta.json();
      if (corpo.mensagem) mensagem = corpo.mensagem;
    } catch (e) {
      // a resposta de erro não tinha JSON; fica a mensagem padrão
    }
    throw new Error(mensagem);
  }

  return resposta.json();
}

export default {
  buscarMenu() {
    return requisicao("/menu");
  },
  buscarOpcionais() {
    return requisicao("/opcionais");
  },
  buscarIntensidades() {
    return requisicao("/intensidades");
  },
  buscarStatus() {
    return requisicao("/status_pedido");
  },
  buscarPedidos() {
    return requisicao("/pedidos");
  },
  criarPedido(pedido) {
    return requisicao("/pedidos", {
      method: "POST",
      body: JSON.stringify(pedido),
    });
  },
  atualizarStatusPedido(id, statusId) {
    return requisicao(`/pedidos/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ statusId }),
    });
  },
  deletarPedido(id) {
    return requisicao(`/pedidos/${id}`, { method: "DELETE" });
  },
};
