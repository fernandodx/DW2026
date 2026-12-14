🍕 Bella Massa Pizzaria — Sistema de Cardápio e Pedidos

Aplicação web desenvolvida como Projeto Final da disciplina de Desenvolvimento Web (UniCEUB), simulando o sistema digital de atendimento, visualização de cardápio e gerenciamento de pedidos da Bella Massa Pizzaria.

🔗 Acesse o site publicado: https://projetofinal-lc6k.vercel.app

📋 O que foi feito

O projeto consiste em uma aplicação completa dividida em Front-end e Back-end (Mock API) para permitir a interação dinâmica com os dados da pizzaria:

Catálogo / Cardápio Interativo: Exibição dinâmica das pizzas artesanais consumindo dados diretamente de uma API REST, apresentando sabores, ingredientes e valores.

Gerenciamento de Pedidos: Fluxo completo para realização, consulta e acompanhamento de pedidos (GET, POST, PUT/DELETE), persistindo as informações no banco de dados simulado.

Separação de Ambientes (Deploy): Desacoplamento entre a interface do usuário (hospedada na Vercel) e a camada de dados (hospedada no Render), garantindo que a aplicação funcione integralmente online e não apenas em ambiente local (localhost).

Tratamento de Erros e Feedback Visual: Implementação de alertas amigáveis ao usuário caso ocorra falha de comunicação com a API.

🛠️ Escolhas Técnicas e Justificativas

A arquitetura do projeto foi pensada para equilibrar simplicidade, boas práticas de desenvolvimento moderno e facilidade de manutenção:

1. Front-end (HTML, CSS e JavaScript)

Por que foi escolhido: Permite controle total sobre a estrutura semântica, estilização responsiva e manipulação do DOM, além de consolidar os fundamentos de consumo de APIs assíncronas utilizando fetch / Async-Await.

2. Mock API com json-server (v0.17.4) e Node.js

Por que foi escolhido: O json-server permite criar uma API REST completa e funcional em poucos minutos a partir de um arquivo db.json, suportando todos os verbos HTTP necessários para o CRUD de pedidos sem a complexidade inicial de configurar um banco de dados relacional tradicional. A versão 0.17.4 foi escolhida por sua estabilidade e compatibilidade direta com middlewares padrão de CORS.

3. Hospedagem do Front-end na Vercel

Por que foi escolhido: A Vercel oferece integração contínua (CI/CD) nativa com o GitHub — a cada git push, o site é atualizado automaticamente. Além disso, fornece certificado SSL (HTTPS) gratuito e distribuição global via CDN, garantindo carregamento rápido da interface.

4. Hospedagem da API no Render

Por que foi escolhido: Como a Vercel é focada em aplicações front-end/serverless e não mantém um servidor json-server rodando continuamente em memória, o Render foi escolhido para hospedar o serviço Node.js (node index.js) de forma gratuita, fornecendo uma URL pública com HTTPS e gerenciamento dinâmico de portas (process.env.PORT).

📂 Estrutura da Arquitetura

Repositório Front-end: Contém as páginas, estilos e scripts de consumo da API, conectado à Vercel.

Repositório API (api-tburguer / Pizzaria API): Contém o servidor Express/JSON-Server (index.js), dependências (package.json) e a base de dados (db.json), conectado ao Render.

👨‍💻 Autor

Desenvolvido por Luiz Morisson
