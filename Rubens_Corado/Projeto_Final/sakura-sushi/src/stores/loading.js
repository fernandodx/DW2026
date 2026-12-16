import { reactive } from "vue";

/**
 * Estado global de carregamento.
 * Usa um contador (e não um booleano) porque várias requisições podem
 * acontecer ao mesmo tempo: o loading só some quando TODAS terminarem.
 */
export const loading = reactive({
  pendentes: 0,
  get ativo() {
    return this.pendentes > 0;
  },
  iniciar() {
    this.pendentes++;
  },
  finalizar() {
    this.pendentes = Math.max(0, this.pendentes - 1);
  },
});
