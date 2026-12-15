<template>
  <div id="app">
    <nav-bar-component />
    <banner-component />
    <main class="container py-5">
      <router-view />
    </main>
    <alert-component
      v-if="alert.message"
      :type="alert.type"
      :message="alert.message"
      @dismiss="dismissAlert"
    />
  </div>
</template>

<script>
import AlertComponent from "./components/AlertComponent.vue";
import BannerComponent from "./components/BannerComponent.vue";
import NavBarComponent from "./components/NavBarComponent.vue";

export default {
  name: "App",
  components: { AlertComponent, BannerComponent, NavBarComponent },
  data() {
    return {
      alert: { type: "info", message: "" },
      alertTimer: null,
    };
  },
  provide() {
    return { notify: this.notify };
  },
  beforeUnmount() {
    clearTimeout(this.alertTimer);
  },
  methods: {
    notify({ type = "info", message }) {
      clearTimeout(this.alertTimer);
      this.alert = { type, message };
      this.alertTimer = setTimeout(this.dismissAlert, 5000);
    },
    dismissAlert() {
      this.alert = { ...this.alert, message: "" };
      clearTimeout(this.alertTimer);
    },
  },
};
</script>

<style>
:root {
  --pizza-red: #b52e25;
  --pizza-red-dark: #84231e;
  --pizza-cream: #fff8ed;
  --pizza-gold: #e8ad45;
  --pizza-green: #426b4c;
}

html {
  min-width: 320px;
  background: var(--pizza-cream);
}

body {
  margin: 0;
  background: var(--pizza-cream);
  color: #34251f;
  font-family: "Trebuchet MS", Arial, sans-serif;
}

#app {
  min-height: 100vh;
}

h1,
h2,
h3,
.navbar-brand {
  font-family: Georgia, "Times New Roman", serif;
}

.card {
  border: 1px solid #eadbc6;
  border-radius: 0.9rem;
  box-shadow: 0 0.4rem 1.4rem rgb(74 39 22 / 7%);
  overflow: hidden;
}

.btn-pizza {
  border-color: var(--pizza-red);
  background: var(--pizza-red);
  color: white;
}

.btn-pizza:hover,
.btn-pizza:focus {
  border-color: var(--pizza-red-dark);
  background: var(--pizza-red-dark);
  color: white;
}

.text-pizza {
  color: var(--pizza-red);
}

.form-control:focus,
.form-select:focus {
  border-color: var(--pizza-gold);
  box-shadow: 0 0 0 0.2rem rgb(232 173 69 / 25%);
}
</style>
