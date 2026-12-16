# 🍕 T-Pizza

Aplicação web desenvolvida como Projeto Final da disciplina de Desenvolvimento Web (**DW2026**), adaptando a arquitetura base para o sistema de pedidos e gerenciamento de cardápio de uma pizzaria artesanal.

## 🔗 Links da Aplicação em Produção

* **Frontend (Vercel):** https://t-pizza.vercel.app
* **Backend / API (Render):** https://api-tpizza.onrender.com

> **Notas sobre o ambiente gratuito (Render):**
> - Após 15 minutos de inatividade, o primeiro acesso pode levar até 50 segundos para reiniciar o servidor.
> - Operações de criação, edição e exclusão de pedidos funcionam normalmente durante o uso, retornando ao estado original do `db.json` quando a instância entra em repouso.

---

## 🛠️ Decisões Técnicas

* **Identidade Visual e Domínio de Negócio:** Toda a estrutura de dados, rotas e interface foi adaptada para o contexto de pizzaria artesanal (*T-Pizza*), com paleta de cores temática, imagens vetoriais (`SVG` inline no `db.json` para evitar quebra de links externos) e separação entre cardápio tradicional e **edições limitadas** em destaque.
* **Arquitetura Componentizada (Vue 3 + Vue Router):** Divisão clara entre páginas (`Cardápio` e `Pedidos`) e componentes reutilizáveis (cabeçalho, banner, listagem de produtos, formulário de pedido, painel administrativo e alertas), garantindo manutenção simples e navegação fluida em SPA (*Single Page Application*).
* **Usabilidade e Feedback ao Usuário:**
  * Indicadores de carregamento (*loading*) durante as requisições assíncronas à API.
  * Validação de campos obrigatórios antes do envio do formulário.
  * Alertas dinâmicos por tipo de operação (sucesso ou erro de conexão com a API) e redirecionamento automático após a criação do pedido.
* **Separação de Ambientes (`VUE_APP_API_BASE_URL`):** O endereço da API foi externalizado por meio da variável de ambiente `VUE_APP_API_BASE_URL`, permitindo alternar entre o `json-server` local (`http://localhost:3000`) e a instância em nuvem no Render sem alterar o código-fonte.
* **Deploy Contínuo:** Frontend hospedado no **Vercel** e API REST simulada (`json-server`) hospedada no **Render**, ambos integrados ao GitHub.

---

## 🤖 Transparência sobre Uso de IA

Em conformidade com as diretrizes de avaliação da disciplina, registra-se que ferramentas de Inteligência Artificial foram utilizadas como apoio durante o desenvolvimento (adaptação dos dados e componentes para o tema de pizzaria, configuração de variáveis de ambiente e depuração do deploy entre Vercel e Render), mantendo a arquitetura baseada em `json-server`.

---

## 💻 Como Executar Localmente

1. **Instalar as dependências:**
   ```bash
   npm install
