<template>
  <main class="container page">
    <div class="page-heading"><span>Seu carrinho</span><h1>Produtos selecionados</h1></div>
    <div v-if="cartState.items.length" class="cart-layout">
      <section class="cart-list">
        <div class="cart-list-heading"><strong>{{ cartCount }} {{ cartCount === 1 ? "item" : "itens" }}</strong><button @click="clearCartItems"><i class="bi bi-trash3"></i> Limpar carrinho</button></div>
        <article v-for="item in cartState.items" :key="item.id" class="cart-item">
          <img :src="item.imagem" :alt="item.nome" />
          <div class="cart-info"><span>{{ item.categoria }}</span><h2>{{ item.nome }}</h2><strong>{{ formatPrice(item.preco) }}</strong></div>
          <div class="quantity"><button @click="changeQuantity(item.id,-1)" aria-label="Diminuir">-</button><b>{{ item.quantidade }}</b><button @click="changeQuantity(item.id,1)" aria-label="Aumentar">+</button></div>
          <div class="subtotal"><span>Subtotal</span><strong>{{ formatPrice(item.preco * item.quantidade) }}</strong></div>
          <button class="remove" @click="removeFromCart(item.id)" aria-label="Remover"><i class="bi bi-trash3"></i></button>
        </article>
      </section>
      <aside class="summary">
        <h2>Resumo do pedido</h2>
        <label class="customer-field">
          <span>Nome do cliente *</span>
          <input
            v-model.trim="customerName"
            :class="{ invalid: submitted && !customerName }"
            type="text"
            placeholder="Digite seu nome"
          />
        </label>
        <div><span>Produtos ({{ cartCount }})</span><strong>{{ formatPrice(cartTotal) }}</strong></div>
        <div><span>Entrega</span><strong class="free">Gratis</strong></div><hr />
        <div class="total"><span>Total</span><strong>{{ formatPrice(cartTotal) }}</strong></div>
        <button :disabled="creating" class="checkout" @click="createOrder">{{ creating ? "Criando pedido..." : "Finalizar pedido" }}</button>
        <router-link to="/" class="continue">Continuar comprando</router-link>
      </aside>
    </div>
    <div v-else class="empty-cart"><i class="bi bi-cart-x"></i><h2>Seu carrinho esta vazio</h2><p>Adicione produtos para continuar.</p><router-link to="/">Ver produtos</router-link></div>
  </main>
</template>
<script>
import { cartState,cartCount,cartTotal,changeQuantity,removeFromCart,clearCart,showAlert } from "@/store/cart";
export default {
  name:"CarrinhoView",
  data:()=>({creating:false,customerName:"",submitted:false}),
  computed:{cartState:()=>cartState,cartCount:()=>cartCount.value,cartTotal:()=>cartTotal.value},
  methods:{
    changeQuantity,removeFromCart,
    clearCartItems(){clearCart();showAlert("info","Carrinho limpo.");},
    formatPrice(value){return new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(value);},
    async createOrder(){
      this.submitted=true;
      if(!this.customerName){
        showAlert("warning","Informe o nome do cliente para finalizar o pedido.");
        return;
      }
      this.creating=true;
      try{
        const response=await fetch(`${this.$apiUrl}/pedidos`,{method:"POST",headers:{ "Content-Type":"application/json"},
          body:JSON.stringify({cliente:this.customerName,produtos:cartState.items.map(({id,nome,preco,quantidade,imagem,categoria})=>({id,nome,preco,quantidade,imagem,categoria})),quantidade:cartCount.value,valorTotal:cartTotal.value,data:new Date().toISOString(),status:"Pedido realizado"})});
        if(!response.ok)throw new Error("Nao foi possivel criar o pedido.");
        clearCart();showAlert("success","Pedido criado com sucesso!");this.$router.push("/pedidos");
      }catch(error){showAlert("error",error.message);}finally{this.creating=false;}
    }
  }
};
</script>
<style scoped>
.page{min-height:520px;padding-top:44px}.page-heading span{color:#1769aa;font-size:12px;font-weight:900;text-transform:uppercase}.page-heading h1{margin:5px 0 24px;color:#0b1f3a}.cart-layout{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:22px}.cart-list,.summary{background:#fff;border:1px solid #e2eaf3;border-radius:12px}.cart-list-heading{height:58px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #edf1f6;padding:0 18px}.cart-list-heading button{border:0;background:transparent;color:#dc3545;font-size:13px}.cart-item{min-height:128px;display:grid;grid-template-columns:110px minmax(180px,1fr) 112px 110px 42px;align-items:center;gap:14px;padding:14px 18px;border-bottom:1px solid #edf1f6}.cart-item:last-child{border-bottom:0}.cart-item img{width:110px;height:90px;border-radius:8px;object-fit:cover}.cart-info span{color:#1769aa;font-size:11px;font-weight:800;text-transform:uppercase}.cart-info h2{margin:4px 0 7px;font-size:15px}.cart-info strong{color:#0b1f3a}.quantity{height:38px;display:grid;grid-template-columns:32px 38px 32px;border:1px solid #dfe6ef;border-radius:8px;overflow:hidden}.quantity button{border:0;background:#f5f7fa}.quantity b{display:grid;place-items:center}.subtotal{display:flex;flex-direction:column}.subtotal span{color:#697386;font-size:11px}.subtotal strong{color:#0b1f3a}.remove{border:0;background:#fff1f1;color:#dc3545;width:36px;height:36px;border-radius:8px}.summary{height:max-content;padding:22px}
.customer-field{display:flex;flex-direction:column;gap:6px;margin:14px 0}.customer-field span{font-size:12px;font-weight:800;color:#697386}.customer-field input{height:42px;border:1px solid #dfe6ef;border-radius:8px;padding:0 11px;outline:none}.customer-field input:focus{border-color:#1769aa}.customer-field input.invalid{border:2px solid #dc3545;background:#fff5f5}.summary h2{margin:0 0 20px;font-size:18px}.summary>div{display:flex;justify-content:space-between;margin:12px 0}.summary hr{border:0;border-top:1px solid #e7edf4}.free{color:#198754}.total strong{color:#0b1f3a;font-size:20px}.checkout{width:100%;height:46px;border:0;border-radius:8px;background:#1769aa;color:#fff;font-weight:800}.continue{display:block;text-align:center;margin-top:14px;color:#1769aa;font-size:13px;font-weight:800}.empty-cart{text-align:center;padding:70px;background:#fff;border:1px solid #e2eaf3;border-radius:12px}.empty-cart i{font-size:48px;color:#1769aa}.empty-cart a{display:inline-block;margin-top:10px;background:#1769aa;color:#fff;border-radius:8px;padding:11px 16px;font-weight:800}@media(max-width:900px){.cart-layout{grid-template-columns:1fr}.cart-item{grid-template-columns:90px 1fr 112px 42px}.subtotal{display:none}.cart-item img{width:90px}}@media(max-width:600px){.cart-item{grid-template-columns:76px 1fr 42px}.cart-item img{width:76px;height:76px}.quantity{grid-column:2}.remove{grid-column:3;grid-row:1}}
</style>
