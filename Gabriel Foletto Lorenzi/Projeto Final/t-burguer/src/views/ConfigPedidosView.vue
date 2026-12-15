<template>
    <div>
        <div class=" d-flex  justify-cont-between align-items-center mb-4">
            <h1 class="h3 mb-0">Personalize seu pedido</h1>
        </div>

    </div>

    <pedido-component :burguer="hamburguerSelecionar" />

</template>

<script>
import PedidoComponent from "@components/PedidoComponent.vue";
export default{
        name: "ConfiguracaoPedidoView",
        components: {
            PedidoComponent,
        },
        data(){
            return {
                hamburguerSelecionado: null,
            };
        },

        mounted(){
            const query = this.$route.query;
            if(query.burguer){
                this.hamburguerSelecionado = JSON.parse(decodeURIComponent(query.burguer));
            }
        }
};

</script>
