<template>
  <main class="container page-section">
    <section class="auth-card">
      <span class="section-eyebrow">ÁREA DO CLIENTE</span>
      <h1 class="page-title">
        {{ registerMode ? "Criar conta" : "Bem-vindo de volta" }}
      </h1>
      <p class="text-secondary">
        {{
          registerMode
            ? "Cadastre-se para fazer compras e acompanhar seus pedidos."
            : "Entre para continuar suas compras na TechStore."
        }}
      </p>

      <AlertComponent
        :show="!!errorMessage"
        type="error"
        :message="errorMessage"
        @close="errorMessage = ''"
      />

      <form class="mt-4" @submit.prevent="submit">
        <div v-if="registerMode" class="mb-3">
          <label for="name" class="form-label">Nome completo</label>
          <input
            id="name"
            v-model.trim="name"
            class="form-control"
            autocomplete="name"
            minlength="2"
            maxlength="120"
            required
          />
        </div>
        <div class="mb-3">
          <label for="email" class="form-label">E-mail</label>
          <input
            id="email"
            v-model.trim="email"
            type="email"
            class="form-control"
            autocomplete="email"
            maxlength="254"
            required
          />
        </div>
        <div class="mb-3">
          <label for="password" class="form-label">Senha</label>
          <input
            id="password"
            v-model="password"
            type="password"
            class="form-control"
            :autocomplete="registerMode ? 'new-password' : 'current-password'"
            :minlength="registerMode ? 8 : 1"
            maxlength="72"
            required
          />
          <small v-if="registerMode" class="text-secondary">
            Use no mínimo 8 caracteres.
          </small>
        </div>
        <button
          class="btn btn-primary w-100 py-2"
          type="submit"
          :disabled="loading"
        >
          <span
            v-if="loading"
            class="spinner-border spinner-border-sm me-2"
            aria-hidden="true"
          ></span>
          {{ loading ? "Aguarde..." : registerMode ? "Criar conta" : "Entrar" }}
        </button>
      </form>

      <p class="text-center mt-4 mb-0">
        {{ registerMode ? "Já tem uma conta?" : "Ainda não tem uma conta?" }}
        <button class="btn btn-link p-0" type="button" @click="toggleMode">
          {{ registerMode ? "Fazer login" : "Cadastre-se" }}
        </button>
      </p>
    </section>
  </main>
</template>

<script>
import AlertComponent from "@/components/AlertComponent.vue";
import { api } from "@/services/api";
import { auth } from "@/services/auth";

export default {
  name: "LoginView",
  components: { AlertComponent },
  data() {
    return {
      registerMode: false,
      name: "",
      email: "",
      password: "",
      loading: false,
      errorMessage: "",
    };
  },
  methods: {
    toggleMode() {
      this.registerMode = !this.registerMode;
      this.errorMessage = "";
    },
    async submit() {
      this.loading = true;
      this.errorMessage = "";
      try {
        const path = this.registerMode ? "/auth/register" : "/auth/login";
        const data = this.registerMode
          ? { name: this.name, email: this.email, password: this.password }
          : { email: this.email, password: this.password };
        const session = await api.post(path, data);
        auth.setSession(session);

        const destination = this.$route.query.redirect;
        const safeDestination =
          typeof destination === "string" &&
          destination.startsWith("/") &&
          !destination.startsWith("//")
            ? destination
            : "/";
        this.$router.replace(safeDestination);
      } catch (error) {
        this.errorMessage =
          error.message || "Não foi possível autenticar. Tente novamente.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
