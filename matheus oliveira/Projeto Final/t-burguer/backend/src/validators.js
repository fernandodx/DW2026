class HttpError extends Error {
  constructor(status, mensagem) {
    super(mensagem);
    this.name = "HttpError";
    this.status = status;
  }
}

function extrairId(valor, fallbackId) {
  if (valor && typeof valor === "object" && valor.id !== undefined) return Number(valor.id);
  if (fallbackId !== undefined) return Number(fallbackId);
  return NaN;
}

function resolverListaCatalogo(itensRecebidos, catalogo, nomeCampo) {
  if (itensRecebidos === undefined) return [];
  if (!Array.isArray(itensRecebidos)) {
    throw new HttpError(400, `O campo "${nomeCampo}" deve ser uma lista.`);
  }
  const vistos = new Set();
  const resolvidos = [];
  for (const entrada of itensRecebidos) {
    const id = typeof entrada === "object" && entrada !== null ? Number(entrada.id) : Number(entrada);
    if (!Number.isInteger(id) || vistos.has(id)) continue;
    const encontrado = catalogo.find((c) => Number(c.id) === id);
    if (!encontrado) {
      throw new HttpError(400, `Item inválido em "${nomeCampo}" (id ${id}).`);
    }
    vistos.add(id);
    resolvidos.push({ ...encontrado });
  }
  return resolvidos;
}

/**
 * Valida o payload de criação de pedido e recalcula o valor total no servidor
 * usando os preços oficiais do catálogo.
 */
function validarNovoPedido(payload, db) {
  if (!payload || typeof payload !== "object") {
    throw new HttpError(400, "Corpo da requisição inválido.");
  }

  const nome = typeof payload.nome === "string" ? payload.nome.trim() : "";
  if (nome.length < 2 || nome.length > 60) {
    throw new HttpError(400, "Informe o nome do cliente (entre 2 e 60 caracteres).");
  }

  const donutId = extrairId(payload.donut, payload.donutId);
  const todosDonuts = [...(db.menu?.limitado || []), ...(db.menu?.donuts || [])];
  const donut = todosDonuts.find((d) => Number(d.id) === donutId);
  if (!donut) {
    throw new HttpError(400, "Donut selecionado não encontrado no cardápio.");
  }

  const embalagemId = extrairId(payload.embalagem, payload.embalagemId);
  const embalagem = (db.embalagens || []).find((e) => Number(e.id) === embalagemId);
  if (!embalagem) {
    throw new HttpError(400, "Escolha uma embalagem válida.");
  }

  const adicionais = resolverListaCatalogo(
    payload.adicionais ?? payload.adicionaisIds,
    db.opcionais?.adicionais || [],
    "adicionais"
  );
  const bebidas = resolverListaCatalogo(
    payload.bebidas ?? payload.bebidasIds,
    db.opcionais?.bebidas || [],
    "bebidas"
  );

  const observacao = typeof payload.observacao === "string" ? payload.observacao.trim().slice(0, 200) : "";

  const subtotal = Number(donut.valor) * Number(embalagem.quantidade);
  const desconto = Math.round(subtotal * Number(embalagem.desconto || 0)) / 100;
  const somaExtras = [...adicionais, ...bebidas].reduce((acc, item) => acc + Number(item.valor), 0);
  const total = Math.round((subtotal - desconto + somaExtras) * 100) / 100;

  const proximoId = (db.pedidos || []).reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;

  return {
    id: proximoId,
    nome,
    embalagem: { ...embalagem },
    adicionais,
    bebidas,
    observacao,
    donut: { ...donut },
    total,
    statusId: 1,
    criadoEm: new Date().toISOString(),
  };
}

/**
 * Valida alterações parciais em um pedido (status e/ou observação).
 */
function validarAtualizacaoPedido(payload, db) {
  if (!payload || typeof payload !== "object") {
    throw new HttpError(400, "Corpo da requisição inválido.");
  }

  const alteracoes = {};
  if (payload.statusId !== undefined) {
    const statusId = Number(payload.statusId);
    const existe = (db.status_pedido || []).some((s) => Number(s.id) === statusId);
    if (!existe) {
      throw new HttpError(400, "Status do pedido inválido.");
    }
    alteracoes.statusId = statusId;
  }

  if (payload.observacao !== undefined) {
    if (typeof payload.observacao !== "string") {
      throw new HttpError(400, "Observação deve ser um texto.");
    }
    alteracoes.observacao = payload.observacao.trim().slice(0, 200);
  }

  if (Object.keys(alteracoes).length === 0) {
    throw new HttpError(400, "Nenhum campo válido enviado para atualização.");
  }

  return alteracoes;
}

module.exports = { HttpError, validarNovoPedido, validarAtualizacaoPedido };
