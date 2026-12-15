# 🍕 Bella Massa Pizzaria — Sistema de Cardápio e Pedidos

Projeto final da disciplina de Desenvolvimento Web, desenvolvido com foco na adaptação completa de identidade visual, experiência do utilizador (UX) e integração com API RESTful em nuvem.

## 🌐 Links da Aplicação
* **Front-end (Vercel):** https://projetofinal-lc6k.vercel.app
* **API Mock (`json-server` no Render):**https://api-tburguer-ufgl.onrender.com

---

## 🎯 Objetivos
O objetivo principal desta atividade foi transformar a aplicação base num sistema funcional de pedidos online para a **Bella Massa Pizzaria**, contemplando:
* **Adaptação de Domínio e Visual:** Criação de uma nova identidade visual temática (paleta em vermelho escuro, dourado e verde), tipografia e imagens de pizzas artesanais, além da reestruturação dos dados para suportar sabores, ingredientes, preços e destaques do cardápio.
* **Gestão Completa de Pedidos (CRUD):** Permitir ao utilizador consultar o cardápio dinâmico, realizar novos pedidos, acompanhar o estado, editar e remover registos diretamente na API.
* **Melhoria de Usabilidade:** Implementação de indicadores de carregamento (*loading*) durante as chamadas assíncronas, alertas dinâmicos de feedback, validação de campos obrigatórios e redirecionamento automático após a confirmação de um pedido.

---

## 🏗️ Arquitetura
A solução foi desenhada numa arquitetura cliente-servidor desacoplada, separando a interface do utilizador da camada de dados para permitir o alojamento independente na nuvem:

* **Camada de Apresentação (Front-end — Vercel):**
  * Desenvolvida com tecnologias web padrão (HTML5, CSS3 e JavaScript), consumindo os recursos da API de forma assíncrona através da `Fetch API`.
  * Alojada na **Vercel** para garantir entrega contínua (CI/CD) a partir do GitHub, distribuição via CDN e comunicação segura via HTTPS.

* **Camada de Dados (Back-end / API Mock — Render):**
  * Construída sobre Node.js utilizando o **`json-server` (`v0.17.4`)** e um ficheiro de configuração personalizado (`index.js`) que ativa os cabeçalhos **CORS** (`jsonServer.defaults()`) e lê a porta dinamicamente através de variáveis de ambiente (`process.env.PORT`).
  * Publicada no **Render** para expor os endpoints REST (`/cardapio` ou `/pizzas` e `/pedidos`) publicamente na internet, substituindo a dependência de um servidor local (`localhost`).

---

## ⚙️ Instruções de Execução

### Pré-requisitos
* **Node.js** (versão 18 ou superior)
* **Git** instalado na máquina

### 1. Executar a API (`json-server`) localmente
```bash
# Clonar o repositório da API e entrar na pasta
git clone [https://github.com/luizmorisson/api-tburguer.git](https://github.com/luizmorisson/api-tburguer.git)
cd api-tburguer

# Instalar as dependências
npm install

# Iniciar o servidor
npm start
