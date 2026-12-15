// Backend do Shaker Bar (Node.js + Express).
// Substitui o json-server: tem as mesmas rotas, então o front não precisou mudar,
// mas aqui o servidor valida os pedidos e calcula o valor total sozinho.
const express = require("express");
const cors = require("cors");
const { lerBanco, salvarBanco } = require("./banco");

const app = express();
const PORTA = process.env.PORT || 3000;

app.use(cors()); // libera o front (outro domínio, na Vercel) para chamar a API
app.use(express.json()); // transforma o corpo das requisições em objeto JS

// ---------- Rotas de consulta ----------

app.get("/", (req, res) => {
  res.json({
    api: "Shaker Bar",
    rotas: ["/menu", "/opcionais", "/intensidades", "/status_pedido", "/pedidos"],
  });
});

app.get("/menu", (req, res) => res.json(lerBanco().menu));
app.get("/opcionais", (req, res) => res.json(lerBanco().opcionais));
app.get("/intensidades", (req, res) => res.json(lerBanco().intensidades));
app.get("/status_pedido", (req, res) => res.json(lerBanco().status_pedido));
app.get("/pedidos", (req, res) => res.json(lerBanco().pedidos));

app.get("/pedidos/:id", (req, res) => {
  const pedido = lerBanco().pedidos.find((p) => p.id === Number(req.params.id));
  if (!pedido) return res.status(404).json({ mensagem: "Pedido não encontrado." });
  res.json(pedido);
});

// ---------- Criar pedido ----------

// Procura os itens no próprio banco pelo id. Assim o preço que vale é o do
// servidor, e não o que veio do navegador (que poderia ter sido alterado).
function montarPedido(corpo, banco) {
  const todosDrinks = [...banco.menu.drinks, ...banco.menu.limitado];
  const drink = corpo.drink && todosDrinks.find((d) => d.id === corpo.drink.id);
  const intensidade =
    corpo.intensidade &&
    banco.intensidades.find((i) => i.id === corpo.intensidade.id);
  const mesa = Number(corpo.mesa);
  const nome = typeof corpo.nome === "string" ? corpo.nome.trim() : "";

  const camposFaltando = [];
  if (!nome) camposFaltando.push("Nome do cliente");
  if (!Number.isInteger(mesa) || mesa < 1 || mesa > 99) camposFaltando.push("Mesa (de 1 a 99)");
  if (!intensidade) camposFaltando.push("Intensidade");
  if (!drink) camposFaltando.push("Drink");

  const filtrarPorId = (lista, opcoes) =>
    (Array.isArray(lista) ? lista : [])
      .map((item) => opcoes.find((o) => o.id === item.id))
      .filter(Boolean);

  const adicionais = filtrarPorId(corpo.adicionais, banco.opcionais.adicionais);
  const petiscos = filtrarPorId(corpo.petiscos, banco.opcionais.petiscos);
  const somar = (lista) => lista.reduce((total, item) => total + item.valor, 0);

  return {
    camposFaltando,
    pedido: {
      nome,
      mesa,
      drink,
      intensidade,
      adicionais,
      petiscos,
      observacao: typeof corpo.observacao === "string" ? corpo.observacao.trim().slice(0, 200) : "",
      valorTotal: drink ? drink.valor + somar(adicionais) + somar(petiscos) : 0,
      statusId: 1,
    },
  };
}

app.post("/pedidos", (req, res) => {
  const banco = lerBanco();
  const { camposFaltando, pedido } = montarPedido(req.body, banco);

  if (camposFaltando.length) {
    return res.status(400).json({
      mensagem: `Campos obrigatórios faltando: ${camposFaltando.join(", ")}.`,
      camposFaltando,
    });
  }

  const maiorId = banco.pedidos.reduce((maior, p) => Math.max(maior, p.id), 0);
  const novoPedido = { id: maiorId + 1, ...pedido };
  banco.pedidos.push(novoPedido);
  salvarBanco(banco);

  res.status(201).json(novoPedido);
});

// ---------- Alterar status ----------

app.patch("/pedidos/:id", (req, res) => {
  const banco = lerBanco();
  const pedido = banco.pedidos.find((p) => p.id === Number(req.params.id));
  if (!pedido) return res.status(404).json({ mensagem: "Pedido não encontrado." });

  const statusId = Number(req.body.statusId);
  if (!banco.status_pedido.some((s) => s.id === statusId)) {
    return res.status(400).json({ mensagem: "Status inválido." });
  }

  pedido.statusId = statusId;
  salvarBanco(banco);
  res.json(pedido);
});

// ---------- Excluir pedido ----------

app.delete("/pedidos/:id", (req, res) => {
  const banco = lerBanco();
  const id = Number(req.params.id);
  if (!banco.pedidos.some((p) => p.id === id)) {
    return res.status(404).json({ mensagem: "Pedido não encontrado." });
  }

  banco.pedidos = banco.pedidos.filter((p) => p.id !== id);
  salvarBanco(banco);
  res.json({});
});

// qualquer outra rota
app.use((req, res) => {
  res.status(404).json({ mensagem: "Rota não encontrada." });
});

app.listen(PORTA, () => {
  console.log(`API do Shaker Bar rodando em http://localhost:${PORTA}`);
});
