# T-Tech Eletrônicos — Sistema de Pedidos e Catálogo

Aplicação web desenvolvida em **Vue.js** e **Bootstrap 5** para configuração, realização e gerenciamento de pedidos de produtos eletrônicos, evoluída a partir da base estrutural do projeto *T-Burguer*.

🔗 **Aplicação publicada (Vercel):** [https://dw2026-t-burguer-two.vercel.app](https://dw2026-t-burguer-two.vercel.app)

---

## 1. Evolução de Domínio e Identidade Visual

Para transformar a aplicação em um e-commerce de tecnologia (**T-Tech Eletrônicos**), toda a modelagem de dados, textos, rotas e identidade visual foram reestruturados:

- **Novo domínio de negócio:** Substituição completa do catálogo de lanches por smartphones, notebooks, monitores, consoles, acessórios e periféricos, além de planos de garantia estendida/VIP.
- **Identidade visual e paleta de cores:** Adoção de paleta voltada ao setor de tecnologia (`#0F172A` Navy Dark, `#38BDF8` Cyan Accent e `#F59E0B` Amber para destaques), garantindo contraste adequado e leitura clara em desktop e dispositivos móveis.
- **Destaque de itens exclusivos:** Criação de seção dedicada no topo do catálogo para produtos de **Edição Limitada**, facilitando a visualização imediata de lotes especiais.

---

## 2. Melhorias de Usabilidade e Experiência do Usuário (UX)

Com foco em feedback contínuo ao usuário e prevenção de erros durante o uso da aplicação, foram implementadas as seguintes melhorias:

- **Indicadores de carregamento (`LoadingComponent`):** Exibidos durante requisições assíncronas (`GET`) ao carregar o catálogo, opções de configuração e lista de pedidos, evitando telas vazias ou sensação de travamento.
- **Componente reutilizável de alertas (`AlertComponent`):** Feedback visual dinâmico para erros de comunicação com a API, validações de formulário e confirmações de operações.
- **Validação de campos obrigatórios:** Bloqueio do envio do pedido caso o produto não tenha sido selecionado ou os campos **Nome do Cliente** e **Plano de Garantia** estejam vazios, listando exatamente o que precisa ser preenchido.
- **Fluxo pós-pedido e notificações CRUD:**
  - Redirecionamento automático para `/pedidos` após a criação de um pedido, acompanhado de notificação de sucesso.
  - Feedback visual ao atualizar o status de entrega (`PATCH`) ou excluir um pedido (`DELETE`), com spinner nos botões durante o envio para evitar cliques duplicados.

---

## 3. Arquitetura e Publicação (Deploy)

A aplicação foi dividida em dois serviços publicados em nuvem no **Vercel**:

1. **Front-end (`Vue CLI` + `Vue Router` + `Bootstrap 5.3.8`):**
   - Hospedado no Vercel a partir do diretório `Filipe Fialho Costa/Projeto Final/t-burguer`.
   - Configurado com `vercel.json` (*rewrites* para `/index.html`) para suportar navegação SPA em histórico HTML5 sem erros `404` ao recarregar rotas internas (`/menu`, `/config-pedido`, `/pedidos`).
   - Comunicação com a API controlada por variáveis de ambiente (`.env.development` e `.env.production` via `VUE_APP_API_BASE_URL`).
2. **API Mock (`json-server`):**
   - Publicada separadamente no Vercel como função *serverless* servindo os recursos `/menu`, `/tipos_garantia`, `/opcionais`, `/status_pedido` e `/pedidos`.

---

## 4. Como Executar Localmente

### Pré-requisitos
- Node.js (v18 ou superior) e npm instalados.

### Passo 1 — Iniciar a API Mock (`json-server`)
Na pasta `banco_mock`, instale as dependências (caso necessário) e inicie o servidor na porta `3000`:
```bash
npx json-server --watch db.json --port 3000
```

### Passo 2 — Iniciar o Front-end Vue
Na pasta `t-burguer`, instale as dependências e execute o servidor de desenvolvimento:
```bash
npm install
npm run serve
```
Acesse `http://localhost:8080/` no navegador.