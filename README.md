# Hub de Manufatura Aditiva para Saúde — AACD

[![Testes](https://github.com/arthurrosafontes/PROJETOINTEGRADOR_AACD/actions/workflows/testes.yml/badge.svg)](https://github.com/arthurrosafontes/PROJETOINTEGRADOR_AACD/actions/workflows/testes.yml)

Plataforma web desenvolvida como **Projeto Integrador** para conectar a **AACD (Associação de Assistência à Criança Deficiente)** a voluntários, makers e FabLabs com impressoras 3D, centralizando o cadastro de próteses, a distribuição inteligente de demandas, o fornecimento de filamentos e o controle de qualidade até a entrega final.

---

## Sobre o Projeto

A produção voluntária de próteses e dispositivos assistivos em impressão 3D costuma depender de contatos manuais e isolados, deixando equipamentos ociosos enquanto demandas aguardam produção.

O **Hub AACD** resolve esse gargalo oferecendo um fluxo ponta a ponta:

1. **Cadastro e homologação:** voluntários e FabLabs se cadastram, aceitam os termos de uso/privacidade e registram as fichas técnicas de suas impressoras 3D.
2. **Matchmaking técnico e geográfico:** funcionários da AACD cadastram próteses e demandas; o sistema cruza compatibilidade de material, volume de impressão, diâmetro de bico e distância rodoviária real até a unidade de destino.
3. **Gestão de material (filamento):** ao aceitar um pedido, o voluntário pode doar material próprio ou solicitar fornecimento pela AACD (retirada em unidade ou envio pelos Correios com rastreio).
4. **Produção, envio e controle de qualidade:** cada etapa é acompanhada com histórico, notificações e validação técnica no recebimento pela AACD.

---

## Principais Funcionalidades

### Área do Funcionário AACD
- **Gestão de próteses:** cadastro de próteses (com ciclo de status controlado pelo servidor: `Inativa` → `Revisão` → `Ativa`) e acompanhamento de produção.
- **Gestão de demandas:** criação, edição, publicação e listagem de demandas vinculadas às 9 unidades AACD cadastradas.
- **Matchmaking (`Ver compatibilidade`):** ranking de impressoras tecnicamente compatíveis e pontuação por distância viária até a unidade selecionada.
- **Voluntários e impressoras:** aprovação/homologação de voluntários e consulta às impressoras cadastradas.
- **Material AACD:** preparação e liberação de filamento para retirada presencial ou postagem pelos Correios.
- **Recebimento e avaliação:** registro do recebimento da peça pronta e controle de qualidade.

### Área do Voluntário / FabLab
- **Cadastro de impressoras 3D:** ficha técnica completa (tecnologia, filamentos compatíveis, volume de impressão, bico, disponibilidade e endereço).
- **Pedidos disponíveis:** visualização filtrada apenas por demandas tecnicamente compatíveis com as impressoras do voluntário.
- **Aceite e material:** seleção do equipamento em ordem de compatibilidade, opção de doação de material ou solicitação à AACD (com sugestão da unidade mais próxima para retirada).
- **Acompanhamento de produção:** controle de etapas, conclusão e registro de envio da peça pronta.

### Recursos Transversais
- **Autenticação e segurança:** login com JWT armazenado em cookie (`HttpOnly`), controle de acesso por perfil (`funcionario` / `voluntario`), hash de senhas com `bcrypt` e recuperação de senha por código.
- **Notificações e e-mails:** notificações internas com fila de disparo de e-mails transacionais via **Resend**.
- **Acessibilidade:** ajuste de tamanho de fonte (100%, 115%, 130%), modo de alto contraste, redução de animações, atalho para pular ao conteúdo e rotulagem ARIA automática.
- **Privacidade e exclusão de conta:** página dedicada de Termos de Uso e Privacidade e fluxo de solicitação de exclusão de conta com protocolo e fila assíncrona (preservando vínculos históricos quando necessário).

---

## Tecnologias Utilizadas

### Backend
- **Node.js** (testado em CI nas versões 20 e 22)
- **Express 5** — API REST e roteamento modular
- **MySQL (`mysql2`)** — dados relacionais (usuários, demandas, pedidos, material, notificações, histórico) com conexão SSL (Aiven)
- **MongoDB Atlas (`mongoose`)** — fichas técnicas das impressoras 3D
- **JWT (`jsonwebtoken`)**, **`cookie-parser`**, **`bcrypt`** — autenticação e segurança
- **Multer** — upload de arquivos e fotos de perfil
- **OpenRouteService (ORS)** — geocodificação e cálculo de rotas rodoviárias (`/v2/matrix/driving-car`)
- **Resend** — envio de e-mails transacionais

### Frontend
- **Single Page Application (SPA)** em **HTML5, CSS3 e JavaScript puro** (sem frameworks JS)
- **Bootstrap 5** (empacotado localmente em `frontend/vendor/bootstrap`)
- Roteamento por hash (`#/rota`) com controle de sessão e perfil no cliente

### Testes e CI
- **Jest** + **`jest-environment-jsdom`**
- **GitHub Actions** (`.github/workflows/testes.yml`) executando `npm run test:coverage` em push e pull requests na `main`

---

## Estrutura do Projeto

```text
PROJETOINTEGRADOR_AACD/
├── .github/
│   └── workflows/
│       └── testes.yml              # Pipeline de CI (Node 20 e 22 + cobertura)
├── backend/
│   ├── app.js                      # Configuração do Express, CORS e registro de rotas
│   ├── config/                     # Conexões (MongoDB, MySQL com SSL), caminhos e unidades AACD
│   ├── controllers/                # Controladores de autenticação e voluntários
│   ├── legado/                     # Versão anterior em SQLite (mantida como referência)
│   ├── middleware/                 # Autenticação JWT e validação de perfil
│   ├── models/                     # Schema Mongoose (FichaTecnicaImpressora)
│   ├── routes/                     # Rotas da API organizadas por domínio
│   ├── scripts/                    # Scripts SQL de migração/estrutura e utilitários CLI
│   └── services/                   # Regras de negócio (matchmaking, ORS, e-mail, notificações, etc.)
├── frontend/
│   ├── index.html                  # Estrutura SPA (<main data-rota="...">)
│   ├── termos-e-privacidade.html   # Termos de Uso e Política de Privacidade
│   ├── css/                        # Estilos globais, telas, componentes, fluxos e preferências
│   ├── img/                        # Logos, favicon e imagens institucionais
│   ├── vendor/bootstrap/           # Bootstrap 5 local
│   └── js/
│       ├── api.js                  # Cliente HTTP base
│       ├── api/                    # Módulos de chamadas por área (conta, demandas, pedidos, impressoras)
│       ├── roteador.js             # Roteamento SPA por hash e guarda de rotas
│       ├── preferencias.js         # Acessibilidade (fonte, contraste, movimento e ARIA)
│       ├── notificacoes.js         # Central de notificações no frontend
│       ├── utilitarios.js          # Funções auxiliares (toasts, máscaras, validações)
│       └── telas/                  # Controladores de cada tela
├── tests/
│   ├── backend/                    # Testes unitários e de serviços do backend
│   └── frontend/                   # Testes de utilitários do frontend
├── .env.example                    # Modelo de variáveis de ambiente
├── package.json                    # Dependências e scripts npm
├── server.js                       # Ponto de entrada do servidor HTTP e filas em segundo plano
├── README-matchmaking.md           # Documentação detalhada das regras de matchmaking e ORS
└── README-material-aacd.md         # Documentação detalhada do fluxo de material fornecido pela AACD
```

---

## Pré-requisitos

- **Node.js** 20 ou superior (com `npm`)
- **MySQL** (o projeto utiliza conexão SSL com certificado CA, como no Aiven)
- **MongoDB Atlas** (ou instância MongoDB compatível)
- Extensão **Live Server** (ou servidor estático local na porta `5500` ou `5501`) para servir o frontend
- *(Opcional)* Chave de API do [OpenRouteService](https://account.heigit.org/) para cálculo de distâncias reais
- *(Opcional)* Chave de API do [Resend](https://resend.com/) para envio de e-mails transacionais

---

## Como Rodar o Projeto

### 1. Clonar o repositório e instalar dependências

```bash
git clone https://github.com/arthurrosafontes/PROJETOINTEGRADOR_AACD.git
cd PROJETOINTEGRADOR_AACD
npm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com base no `.env.example`:

```env
MONGO_URI=mongodb+srv://<usuario>:<senha>@<cluster>.mongodb.net/aacd_producao
# Opcional: DNS alternativo se a consulta SRV/TXT do Atlas falhar na rede (ex.: 1.1.1.1,8.8.8.8)
MONGO_DNS_SERVERS=
PORT=3000

MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=<sua_senha_mysql>
MYSQL_DATABASE=db_aacd

JWT_SECRET=<sua_chave_secreta_jwt>

# Opcional — OpenRouteService (somente backend, nunca expor no frontend)
ORS_API_KEY=

# Opcional — E-mails transacionais (Resend)
RESEND_API_KEY=
AACD_EMAIL_REMETENTE=
```

### 3. Configurar o certificado SSL do MySQL

O pool de conexões em `backend/config/mysql.js` exige o certificado CA para conexão segura:

1. Baixe o **CA certificate** no painel do serviço MySQL (ex.: Aiven).
2. Salve o arquivo em `certs/ca.pem` na raiz do projeto *(a pasta `certs/` é ignorada pelo Git)*.

Para validar a conexão com o MySQL:

```bash
npm run testar-mysql
```

### 4. Preparar o banco de dados

Execute os scripts SQL necessários em `backend/scripts/` no seu banco MySQL (incluindo `fluxo-demandas-20261106.sql`, `material-aacd.sql`, `envio-pedido.sql`, `recebimento-pedido.sql`, `avaliacao-recebimento.sql`, `notificacoes.sql`, `aceite-cadastro.sql`, `recuperacao-senha.sql` e `exclusao-conta.sql`).

Para criar uma conta de funcionário AACD via terminal:

```bash
node backend/scripts/criarFuncionario.js
```

### 5. Iniciar Backend e Frontend

**Backend** (porta padrão `3000`):
```bash
npm start
```

**Frontend:**
Abra `frontend/index.html` utilizando o **Live Server** na porta `5500` ou `5501` (origens permitidas no CORS em `backend/app.js`).

> **Dica:** acesse o frontend usando o mesmo host da API (`localhost` ou `127.0.0.1`) para garantir o envio correto do cookie de sessão.

---

## Rotas Principais da Interface (SPA)

| Área | Rota | Descrição |
| :--- | :--- | :--- |
| Pública | `#/` | Página inicial e apresentação do Hub |
| Pública | `#/funcionario/login` | Login do funcionário AACD |
| Pública | `#/voluntario/login` | Login do voluntário / FabLab |
| Pública | `#/voluntario/cadastro` | Cadastro de novo voluntário |
| Voluntário | `#/voluntario/pedidos-disponiveis` | Demandas compatíveis disponíveis para aceite |
| Voluntário | `#/voluntario/pedidos-aceitos` | Meus pedidos e acompanhamento de material |
| Voluntário | `#/voluntario/producao` | Status da produção, conclusão e envio |
| Voluntário | `#/voluntario/impressora/cadastrar` | Cadastro de impressora 3D |
| Voluntário | `#/voluntario/impressora/lista` | Lista de impressoras do voluntário |
| Funcionário | `#/funcionario/demandas/cadastrar` | Cadastro de nova demanda |
| Funcionário | `#/funcionario/demandas/lista` | Listagem de demandas, matchmaking e material |
| Funcionário | `#/funcionario/voluntarios` | Gestão e homologação de voluntários |
| Funcionário | `#/funcionario/impressoras` | Consulta de impressoras cadastradas |
| Funcionário | `#/funcionario/proteses/cadastrar` | Cadastro de próteses |
| Funcionário | `#/funcionario/proteses/status` | Acompanhamento de status das próteses |
| Logada | `#/{perfil}/meu-perfil` e `#/{perfil}/configuracoes` | Perfil, acessibilidade e exclusão de conta |

---

## Testes Automatizados

O projeto conta com suíte de testes automatizados em Jest cobrindo autenticação, regras de compatibilidade/matchmaking, integração ORS, unidades AACD, envio de e-mails e utilitários do frontend.

```bash
# Executar todos os testes
npm test

# Executar testes com relatório de cobertura
npm run test:coverage
```

---

## Scripts Úteis

| Comando | Descrição |
| :--- | :--- |
| `npm start` | Inicia o servidor Express, conecta ao MongoDB e ativa as filas de notificações e exclusão de contas |
| `npm test` | Executa a suíte de testes com Jest |
| `npm run test:coverage` | Executa os testes gerando relatório de cobertura (`text` e `lcov`) |
| `npm run testar-mysql` | Testa a conectividade com o banco MySQL |
| `node backend/scripts/criarFuncionario.js` | Cadastra interativamente um funcionário AACD no banco |
| `node backend/scripts/listar-solicitacoes-exclusao.js` | Lista solicitações de exclusão de conta pendentes |

---

## Documentação Complementar

- [Matchmaking AACD (`README-matchmaking.md`)](README-matchmaking.md) — regras técnicas, pontuação por distância, configuração do OpenRouteService e limites operacionais.
- [Material Fornecido pela AACD (`README-material-aacd.md`)](README-material-aacd.md) — fluxo de retirada em unidade, envio via Correios, bloqueio de início de produção e validações.

---

## Equipe

Projeto desenvolvido por:

- [@arthurrosafontes](https://github.com/arthurrosafontes)
- [@caioepifanio](https://github.com/caioepifanio)
- [@DaniloBoccatto](https://github.com/DaniloBoccatto)
- [@vitor08f](https://github.com/vitor08f)
- [@Attysla](https://github.com/Attysla)
- [@Caiodania](https://github.com/Caiodania)
---

## Licença

Este projeto está sob a licença **ISC** (conforme definido em `package.json`).
