const moeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatarMoeda(valor) {
  return moeda.format(Number(valor) || 0);
}

/** Soma o prato com todos os acompanhamentos e bebidas escolhidos. */
export function calcularTotal(prato, acompanhamentos = [], bebidas = []) {
  const extras = [...acompanhamentos, ...bebidas].reduce(
    (soma, item) => soma + (Number(item.valor) || 0),
    0
  );
  return (prato ? Number(prato.valor) || 0 : 0) + extras;
}
