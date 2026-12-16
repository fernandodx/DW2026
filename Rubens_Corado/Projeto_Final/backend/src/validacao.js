// Regras de negócio do pedido.
// Diferente do json-server (que salva qualquer coisa), aqui o servidor:
//  - exige os campos obrigatórios;
//  - confere se prato, preparo, acompanhamentos e bebidas existem no cardápio;
//  - usa os preços do cardápio e calcula o total (o cliente não define preço).

class ErroValidacao extends Error {
  constructor(mensagem, campos = {}) {
    super(mensagem);
    this.status = 400;
    this.campos = campos;
  }
}

const idDe = (valor) =>
  valor && typeof valor === "object" ? Number(valor.id) : Number(valor);

function montarPedido(corpo, catalogo) {
  const campos = {};
  const body = corpo || {};

  const nome = typeof body.nome === "string" ? body.nome.trim() : "";
  if (nome.length < 2) campos.nome = "Informe o nome do cliente (mínimo 2 letras).";
  if (nome.length > 60) campos.nome = "O nome pode ter no máximo 60 caracteres.";

  const preparo = catalogo.tipos_preparo.find((t) => t.id === idDe(body.preparo));
  if (!preparo) campos.preparo = "Escolha um tipo de preparo válido.";

  const idPrato = idDe(body.prato);
  const limitado = catalogo.menu.limitado.find((p) => p.id === idPrato);
  const prato = limitado || catalogo.menu.pratos.find((p) => p.id === idPrato);
  if (!prato) campos.prato = "Prato não encontrado no cardápio.";

  const acompanhamentos = buscarItens(
    body.acompanhamentos,
    catalogo.opcionais.acompanhamentos,
    "acompanhamentos",
    campos
  );
  const bebidas = buscarItens(body.bebidas, catalogo.opcionais.bebidas, "bebidas", campos);

  const observacao = typeof body.observacao === "string" ? body.observacao.trim() : "";
  if (observacao.length > 140) campos.observacao = "A observação pode ter no máximo 140 caracteres.";

  if (Object.keys(campos).length) {
    throw new ErroValidacao("Preencha os campos obrigatórios corretamente.", campos);
  }

  const total = [prato, ...acompanhamentos, ...bebidas].reduce((s, i) => s + i.valor, 0);

  return {
    nome,
    preparo,
    prato: { ...prato, limitado: Boolean(limitado) },
    acompanhamentos,
    bebidas,
    observacao,
    total,
    statusId: 5, // "Pedido pendente"
  };
}

function buscarItens(lista, catalogoItens, nomeCampo, campos) {
  if (lista === undefined || lista === null) return [];
  if (!Array.isArray(lista)) {
    campos[nomeCampo] = "Deve ser uma lista.";
    return [];
  }
  const encontrados = [];
  for (const item of lista) {
    const achado = catalogoItens.find((c) => c.id === idDe(item));
    if (!achado) {
      campos[nomeCampo] = `Item inválido em ${nomeCampo}.`;
      return [];
    }
    encontrados.push(achado);
  }
  return encontrados;
}

function validarAtualizacao(corpo, catalogo) {
  const body = corpo || {};
  const permitidos = ["statusId"];
  const extras = Object.keys(body).filter((c) => !permitidos.includes(c));
  if (extras.length) {
    throw new ErroValidacao(`Só é possível alterar o status do pedido.`, {
      campos: `Campos não permitidos: ${extras.join(", ")}`,
    });
  }
  const statusId = Number(body.statusId);
  if (!catalogo.status_pedido.some((s) => s.id === statusId)) {
    throw new ErroValidacao("Status inválido.", { statusId: "Status inexistente." });
  }
  return { statusId };
}

module.exports = { ErroValidacao, montarPedido, validarAtualizacao };
