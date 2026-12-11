import { reactive, computed } from "vue";

const savedCart = (() => {
  try {
    return JSON.parse(localStorage.getItem("techstore-cart")) || [];
  } catch {
    return [];
  }
})();

export const cartState = reactive({
  items: savedCart,
  alert: null,
});

export const cartCount = computed(() =>
  cartState.items.reduce((total, item) => total + item.quantidade, 0)
);

export const cartTotal = computed(() =>
  cartState.items.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
  )
);

function persist() {
  localStorage.setItem("techstore-cart", JSON.stringify(cartState.items));
}

export function showAlert(type, message) {
  cartState.alert = { id: Date.now(), type, message };
}

export function addToCart(product) {
  if (product.estoque <= 0) {
    showAlert("warning", "Produto sem estoque disponivel.");
    return;
  }
  const item = cartState.items.find((entry) => entry.id === product.id);
  if (item) {
    if (item.quantidade >= product.estoque) {
      showAlert("warning", "Quantidade indisponivel em estoque.");
      return;
    }
    item.quantidade += 1;
  } else {
    cartState.items.push({ ...product, quantidade: 1 });
  }
  persist();
  showAlert("success", `${product.nome} foi adicionado ao carrinho.`);
}

export function changeQuantity(id, difference) {
  const item = cartState.items.find((entry) => entry.id === id);
  if (!item) return;
  if (difference > 0 && item.quantidade >= item.estoque) {
    showAlert("warning", "Quantidade indisponivel em estoque.");
    return;
  }
  item.quantidade += difference;
  if (item.quantidade <= 0) removeFromCart(id);
  else persist();
}

export function removeFromCart(id) {
  const item = cartState.items.find((entry) => entry.id === id);
  cartState.items = cartState.items.filter((entry) => entry.id !== id);
  persist();
  showAlert("info", item ? `${item.nome} removido do carrinho.` : "Item removido.");
}

export function clearCart() {
  cartState.items = [];
  persist();
}
