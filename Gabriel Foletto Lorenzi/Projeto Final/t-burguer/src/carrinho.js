import { reactive } from "vue";

const CHAVE = "fornly_carrinho";

function ler() {
  try {
    const itens = JSON.parse(localStorage.getItem(CHAVE)) || [];
    // descarta itens salvos antes de existir tamanho
    return itens.filter((item) => item && item.tamanho);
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

export function precoPizza(pizza, tamanho) {
  const multiplicador = tamanho ? tamanho.multiplicador : 1;
  return Math.round(pizza.valor * multiplicador);
}

export function calcularSubtotal(pizza, tamanho, borda, adicionais, bebidas) {
  const extras = [...adicionais, ...bebidas].reduce(
    (soma, item) => soma + item.valor,
    0
  );
  return precoPizza(pizza, tamanho) + (borda ? borda.valor || 0 : 0) + extras;
}

export function adicionarItem({ pizza, tamanho, borda, adicionais, bebidas }) {
  carrinho.itens.push({
    pizza,
    tamanho,
    borda,
    adicionais,
    bebidas,
    subtotal: calcularSubtotal(pizza, tamanho, borda, adicionais, bebidas),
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
