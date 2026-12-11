const express = require("express");
const pool = require("./db");
const dados = require("./dados.json");

const router = express.Router();

const todasCamisas = dados.menu.limitado.concat(dados.menu.tradicionais);

function lerId(texto) {
  const id = Number(texto);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return null;
  }
  return id;
}

function formatarPedido(linha) {
  return {
    id: linha.id,
    nome: linha.nome,
    camisa: linha.camisa,
    tamanho: linha.tamanho,
    estampa: linha.personalizado
      ? {
          nome: linha.estampa_nome,
          numero: linha.estampa_numero,
          valor: Number(linha.estampa_valor),
        }
      : null,
    personalizacoes: linha.personalizacoes,
    acessorios: linha.acessorios,
    valorTotal: Number(linha.valor_total),
    statusId: linha.status_id,
  };
}

// Troca os itens enviados pelo frontend pelos itens oficiais do catálogo (mesmo id)
function buscarItens(enviados, lista, nomeCampo, erros) {
  if (enviados === undefined) {
    return [];
  }
  if (!Array.isArray(enviados)) {
    erros.push(`${nomeCampo}: envie uma lista.`);
    return [];
  }
  const encontrados = [];
  enviados.forEach((item) => {
    const oficial = lista.find((opcao) => item && opcao.id === item.id);
    if (!oficial) {
      erros.push(`${nomeCampo}: item inválido.`);
    } else if (encontrados.includes(oficial)) {
      erros.push(`${nomeCampo}: item repetido (${oficial.nome}).`);
    } else {
      encontrados.push(oficial);
    }
  });
  return encontrados;
}

function validarPedido(corpo) {
  const erros = [];

  const nome = typeof corpo.nome === "string" ? corpo.nome.trim() : "";
  if (nome.length < 3 || nome.length > 60) {
    erros.push("Nome do cliente: informe de 3 a 60 caracteres.");
  }

  const camisa = todasCamisas.find(
    (item) => corpo.camisa && item.id === corpo.camisa.id
  );
  if (!camisa) {
    erros.push("Camisa não encontrada no catálogo.");
  }

  const tamanho = dados.tamanhos.find(
    (item) => corpo.tamanho && item.id === corpo.tamanho.id
  );
  if (!tamanho) {
    erros.push("Tamanho inválido.");
  }

  let estampa = null;
  if (corpo.estampa) {
    const nomeEstampa =
      typeof corpo.estampa.nome === "string" ? corpo.estampa.nome.trim() : "";
    if (!/^[A-Za-zÀ-ÿ ]{1,12}$/.test(nomeEstampa)) {
      erros.push("Nome para estampa: use de 1 a 12 letras, sem números.");
    }
    const numero = corpo.estampa.numero;
    if (!Number.isInteger(numero) || numero < 0 || numero > 99) {
      erros.push("Número para estampa: use um número inteiro de 0 a 99.");
    }
    estampa = {
      nome: nomeEstampa.toUpperCase(),
      numero: numero,
      valor: dados.opcionais.estampa.valor,
    };
  }

  const personalizacoes = buscarItens(
    corpo.personalizacoes,
    dados.opcionais.personalizacoes,
    "Adicionais",
    erros
  );
  const acessorios = buscarItens(
    corpo.acessorios,
    dados.opcionais.acessorios,
    "Acessórios",
    erros
  );

  return {
    erros,
    pedido: { nome, camisa, tamanho, estampa, personalizacoes, acessorios },
  };
}

// A soma é feita em centavos para evitar erros de arredondamento
function calcularTotal(pedido) {
  let centavos = Math.round(pedido.camisa.valor * 100);
  if (pedido.estampa) {
    centavos += Math.round(pedido.estampa.valor * 100);
  }
  pedido.personalizacoes.forEach((item) => {
    centavos += Math.round(item.valor * 100);
  });
  pedido.acessorios.forEach((acessorio) => {
    centavos += Math.round(acessorio.valor * 100);
  });
  return centavos / 100;
}

router.get("/menu", (req, res) => {
  res.json(dados.menu);
});

router.get("/tamanhos", (req, res) => {
  res.json(dados.tamanhos);
});

router.get("/opcionais", (req, res) => {
  res.json(dados.opcionais);
});

router.get("/status_pedido", (req, res) => {
  res.json(dados.status_pedido);
});

router.get("/pedidos", async (req, res) => {
  const resultado = await pool.query("SELECT * FROM pedidos ORDER BY id");
  res.json(resultado.rows.map(formatarPedido));
});

router.get("/pedidos/:id", async (req, res) => {
  const id = lerId(req.params.id);
  if (!id) {
    return res.status(400).json({ erro: "ID do pedido inválido." });
  }
  const resultado = await pool.query("SELECT * FROM pedidos WHERE id = $1", [
    id,
  ]);
  if (resultado.rowCount === 0) {
    return res.status(404).json({ erro: "Pedido não encontrado." });
  }
  res.json(formatarPedido(resultado.rows[0]));
});

router.post("/pedidos", async (req, res) => {
  const { erros, pedido } = validarPedido(req.body || {});
  if (erros.length > 0) {
    return res
      .status(400)
      .json({ erro: "Dados do pedido inválidos.", detalhes: erros });
  }

  const valorTotal = calcularTotal(pedido);
  const resultado = await pool.query(
    `INSERT INTO pedidos
      (nome, camisa, tamanho, personalizado, estampa_nome, estampa_numero,
       estampa_valor, personalizacoes, acessorios, valor_total, status_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 1)
     RETURNING *`,
    [
      pedido.nome,
      JSON.stringify(pedido.camisa),
      JSON.stringify(pedido.tamanho),
      pedido.estampa !== null,
      pedido.estampa ? pedido.estampa.nome : null,
      pedido.estampa ? pedido.estampa.numero : null,
      pedido.estampa ? pedido.estampa.valor : null,
      JSON.stringify(pedido.personalizacoes),
      JSON.stringify(pedido.acessorios),
      valorTotal,
    ]
  );
  res.status(201).json(formatarPedido(resultado.rows[0]));
});

router.patch("/pedidos/:id", async (req, res) => {
  const id = lerId(req.params.id);
  if (!id) {
    return res.status(400).json({ erro: "ID do pedido inválido." });
  }
  const corpo = req.body || {};
  const status = dados.status_pedido.find((item) => item.id === corpo.statusId);
  if (!status) {
    return res.status(400).json({ erro: "Status inválido." });
  }
  const resultado = await pool.query(
    "UPDATE pedidos SET status_id = $1 WHERE id = $2 RETURNING *",
    [status.id, id]
  );
  if (resultado.rowCount === 0) {
    return res.status(404).json({ erro: "Pedido não encontrado." });
  }
  res.json(formatarPedido(resultado.rows[0]));
});

router.delete("/pedidos/:id", async (req, res) => {
  const id = lerId(req.params.id);
  if (!id) {
    return res.status(400).json({ erro: "ID do pedido inválido." });
  }
  const resultado = await pool.query("DELETE FROM pedidos WHERE id = $1", [id]);
  if (resultado.rowCount === 0) {
    return res.status(404).json({ erro: "Pedido não encontrado." });
  }
  res.status(204).send();
});

module.exports = router;
