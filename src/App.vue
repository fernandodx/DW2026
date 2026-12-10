<template>
  <div id="app">
    <NavBarComponent />
    <BannerComponent v-if="$route.name === 'menu'" />
    <router-view />
    <footer class="site-footer">
      <div
        class="container d-flex flex-wrap justify-content-between align-items-center gap-2"
      >
        <span class="footer-brand">
          <i class="bi bi-cpu-fill me-2"></i>TECHSTORE
        </span>
        <span>Projeto acadêmico · Desenvolvimento Web 2026</span>
        <span>© {{ new Date().getFullYear() }} TechStore</span>
      </div>
    </footer>
  </div>
</template>

<script>
import NavBarComponent from "./components/NavBarComponent.vue";
import BannerComponent from "./components/BannerComponent.vue";

export default {
  name: "App",
  components: { NavBarComponent, BannerComponent },
};
</script>

<style>
:root {
  --tech-navy: #101828;
  --tech-blue: #1570ef;
  --tech-cyan: #22d3ee;
  --tech-bg: #f8fafc;
  --tech-text: #1d2939;
  --tech-muted: #667085;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--tech-bg);
  color: var(--tech-text);
  font-family: "Inter", sans-serif;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

.btn-primary {
  background: var(--tech-blue);
  border-color: var(--tech-blue);
  font-weight: 700;
}

.btn-primary:hover,
.btn-primary:focus {
  background: #175cd3;
  border-color: #175cd3;
}

.tech-navbar {
  background: var(--tech-navy);
  padding: 15px 0;
}

.navbar-brand {
  font-weight: 800;
  letter-spacing: 0.04em;
}

.brand-icon {
  display: inline-grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  color: white;
  background: var(--tech-blue);
}

.brand-accent {
  color: var(--tech-cyan);
}

.tech-navbar .nav-link {
  color: #d0d5dd;
  font-weight: 600;
}

.tech-navbar .nav-link.router-link-active {
  color: white;
}

.hero-section {
  overflow: hidden;
  background: radial-gradient(
    circle at 78% 50%,
    #1d4ed8 0,
    #172554 28%,
    #101828 66%
  );
  color: white;
}

.hero-content {
  min-height: 365px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.hero-copy {
  max-width: 570px;
  padding: 54px 0;
  position: relative;
  z-index: 1;
}

.hero-eyebrow,
.section-eyebrow {
  display: inline-block;
  color: var(--tech-cyan);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.13em;
  margin-bottom: 13px;
}

.hero-copy h1 {
  font-size: clamp(2.5rem, 5vw, 4.1rem);
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.055em;
}

.hero-copy h1 span {
  color: var(--tech-cyan);
}

.hero-copy p {
  max-width: 490px;
  color: #cbd5e1;
  font-size: 1.03rem;
  line-height: 1.7;
  margin: 20px 0 26px;
}

.hero-art {
  position: relative;
  width: 390px;
  height: 300px;
  flex: 0 0 390px;
  display: grid;
  place-items: center;
}

.hero-glow {
  position: absolute;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: #2563eb;
  filter: blur(65px);
  opacity: 0.55;
}

.hero-device {
  position: absolute;
  display: grid;
  place-items: center;
  border: 1px solid #ffffff44;
  box-shadow: 0 25px 70px #0005;
  backdrop-filter: blur(10px);
}

.hero-device i {
  font-size: 6rem;
}

.device-back {
  width: 180px;
  height: 180px;
  border-radius: 35px;
  background: linear-gradient(145deg, #334155dd, #0f172add);
  transform: rotate(12deg) translate(70px, -18px);
  color: #a5f3fc;
}

.device-front {
  width: 210px;
  height: 150px;
  border-radius: 22px;
  background: linear-gradient(145deg, #60a5faaa, #1e3a8aaa);
  transform: rotate(-9deg) translate(-22px, 22px);
  color: white;
}

.device-front i {
  font-size: 5rem;
}

.hero-chip {
  position: absolute;
  bottom: 20px;
  right: -4px;
  padding: 11px 15px;
  background: white;
  color: var(--tech-navy);
  border-radius: 12px;
  font-size: 0.78rem;
  font-weight: 700;
  box-shadow: 0 12px 30px #0003;
}

.page-section {
  padding-top: 54px;
  padding-bottom: 70px;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;
}

.section-heading h1,
.section-heading h2,
.page-title {
  color: var(--tech-navy);
  font-weight: 800;
  letter-spacing: -0.04em;
}

.section-heading h1 {
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  margin: 0 0 8px;
}

.section-heading p {
  color: var(--tech-muted);
  margin: 0;
}

.section-eyebrow {
  color: var(--tech-blue);
  margin-bottom: 7px;
}

.search-box {
  width: min(100%, 290px);
  display: flex;
  align-items: center;
  gap: 10px;
  background: white;
  border: 1px solid #e4e7ec;
  border-radius: 10px;
  padding: 0 13px;
}

.search-box i {
  color: var(--tech-muted);
}

.search-box input {
  width: 100%;
  border: 0;
  outline: 0;
  padding: 12px 0;
  background: transparent;
}

.limited-section {
  padding: 25px;
  border: 1px solid #fed7aa;
  border-radius: 18px;
  background: linear-gradient(120deg, #fff7ed, #fff 65%);
}

.limited-caption {
  color: #b54708;
  font-size: 0.82rem;
  font-weight: 600;
}

.product-card {
  overflow: hidden;
  background: white;
  border: 1px solid #eaecf0;
  border-radius: 16px;
  box-shadow: 0 3px 12px #10182808;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 35px #10182812;
}

.product-image-wrap {
  height: 220px;
  position: relative;
  background: #f2f4f7;
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image {
  transform: scale(1.04);
}

.limited-badge,
.new-badge {
  position: absolute;
  top: 13px;
  left: 13px;
  padding: 7px 10px;
  border-radius: 7px;
  color: white;
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.limited-badge {
  background: #dc2626;
  box-shadow: 0 4px 12px #dc262655;
}

.new-badge {
  background: var(--tech-blue);
}

.product-card-body {
  display: flex;
  flex-direction: column;
  padding: 19px;
  min-height: 205px;
}

.product-category {
  display: block;
  color: var(--tech-blue);
  font-size: 0.67rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 7px;
}

.product-card h3 {
  color: var(--tech-navy);
  font-size: 1.08rem;
  font-weight: 800;
  margin-bottom: 7px;
}

.product-description {
  color: var(--tech-muted);
  font-size: 0.82rem;
  line-height: 1.5;
  min-height: 39px;
}

.product-price {
  color: var(--tech-navy);
  font-size: 1.25rem;
  font-weight: 800;
}

.old-price {
  color: #98a2b3;
  font-size: 0.76rem;
  text-decoration: line-through;
}

.add-button {
  border-radius: 8px;
  font-size: 0.8rem;
  padding: 9px 12px;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 48px 12px;
  color: var(--tech-muted);
}

.empty-state {
  text-align: center;
  padding: 65px 20px;
  background: white;
  border: 1px dashed #d0d5dd;
  border-radius: 16px;
  color: var(--tech-muted);
}

.empty-state > i {
  font-size: 2.6rem;
  color: #98a2b3;
}

.empty-state h3 {
  color: var(--tech-navy);
  font-size: 1.2rem;
  font-weight: 800;
  margin-top: 12px;
}

.back-link {
  color: var(--tech-blue);
  text-decoration: none;
  font-weight: 700;
  font-size: 0.9rem;
}

.checkout-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 26px;
  align-items: start;
}

.checkout-product,
.checkout-form {
  background: white;
  border: 1px solid #eaecf0;
  border-radius: 16px;
  padding: 25px;
  box-shadow: 0 4px 16px #10182808;
}

.auth-card {
  width: min(100%, 480px);
  margin: 20px auto;
  padding: 32px;
  background: white;
  border: 1px solid #eaecf0;
  border-radius: 16px;
  box-shadow: 0 8px 28px #1018280d;
}

.auth-card .form-label {
  color: var(--tech-navy);
  font-weight: 700;
  font-size: 0.86rem;
}

.auth-card .form-control {
  padding: 11px 12px;
  border-color: #d0d5dd;
}

.checkout-product img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 22px;
  background: #f2f4f7;
}

.checkout-product h2,
.checkout-form h2 {
  color: var(--tech-navy);
  font-size: 1.35rem;
  font-weight: 800;
}

.checkout-product p,
.checkout-form > p {
  color: var(--tech-muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

.checkout-product strong {
  font-size: 1.35rem;
  color: var(--tech-blue);
}

.checkout-form .form-label {
  color: var(--tech-navy);
  font-weight: 700;
  font-size: 0.86rem;
}

.checkout-form .form-control {
  padding: 11px 12px;
  border-color: #d0d5dd;
}

.required {
  color: #dc2626;
}

.checkout-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 18px;
  border-top: 1px solid #eaecf0;
}

.checkout-total strong {
  color: var(--tech-navy);
  font-size: 1.5rem;
}

.required-note {
  color: var(--tech-muted);
  font-size: 0.75rem;
}

.orders-list {
  display: grid;
  gap: 14px;
}

.order-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 17px;
  background: white;
  border: 1px solid #eaecf0;
  border-radius: 14px;
}

.order-card > img {
  width: 105px;
  height: 95px;
  object-fit: cover;
  border-radius: 10px;
  background: #f2f4f7;
}

.order-info {
  flex: 1;
  min-width: 0;
}

.order-number {
  color: var(--tech-blue);
  font-size: 0.72rem;
  font-weight: 800;
}

.order-info h2 {
  color: var(--tech-navy);
  font-size: 1rem;
  font-weight: 800;
  margin: 3px 0;
}

.order-info p {
  color: var(--tech-muted);
  font-size: 0.83rem;
  margin: 0;
}

.status-badge {
  border-radius: 20px;
  padding: 4px 9px;
  font-size: 0.68rem;
  font-weight: 800;
}

.status-received {
  background: #eff8ff;
  color: #175cd3;
}

.status-progress {
  background: #fffaeb;
  color: #b54708;
}

.status-sent {
  background: #f4f3ff;
  color: #5925dc;
}

.status-done {
  background: #ecfdf3;
  color: #027a48;
}

.order-actions {
  text-align: right;
}

.order-actions > strong {
  color: var(--tech-navy);
  font-size: 1.05rem;
  white-space: nowrap;
}

.site-footer {
  margin-top: auto;
  padding: 25px 0;
  background: var(--tech-navy);
  color: #98a2b3;
  font-size: 0.76rem;
}

.footer-brand {
  color: white;
  font-weight: 800;
  letter-spacing: 0.07em;
}

@media (max-width: 767px) {
  .hero-content {
    min-height: auto;
  }

  .hero-copy {
    padding: 45px 0;
  }

  .hero-art {
    display: none;
  }

  .section-heading {
    align-items: stretch;
    flex-direction: column;
  }

  .search-box {
    width: 100%;
  }

  .checkout-layout {
    grid-template-columns: 1fr;
  }

  .auth-card {
    padding: 24px;
  }

  .order-card {
    align-items: flex-start;
    flex-wrap: wrap;
  }

  .order-actions {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    text-align: left;
  }
}
</style>
