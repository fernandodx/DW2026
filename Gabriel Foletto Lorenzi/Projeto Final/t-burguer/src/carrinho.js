import { reactive } from "vue";

const CHAVE = "fornly_carrinho";

function ler() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) || [];
  } catch (e) {
    return [];
  }
}

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(carrinho.itens));
  } catch (e) {
    // sem localStorage: o carrinho vale só enquanto a página estiver aberta
  }
}

export const carrinho = reactive({ itens: ler() });

export function calcularSubtotal(pizza, adicionais, bebidas) {
  return [pizza, ...adicionais, ...bebidas].reduce(
    (soma, item) => soma + item.valor,
    0
  );
}

export function adicionarItem({ pizza, borda, adicionais, bebidas }) {
  carrinho.itens.push({
    pizza,
    borda,
    adicionais,
    bebidas,
    subtotal: calcularSubtotal(pizza, adicionais, bebidas),
  });
  salvar();
}

export function removerItem(indice) {
  carrinho.itens.splice(indice, 1);
  salvar();
}

export function limparCarrinho() {
  carrinho.itens.splice(0);
  salvar();
}

export function totalCarrinho() {
  return carrinho.itens.reduce((soma, item) => soma + item.subtotal, 0);
}

export function formatarPreco(valor) {
  return Number(valor || 0)
    .toFixed(2)
    .replace(".", ",");
}
