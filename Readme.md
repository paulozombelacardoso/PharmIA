# 🧠 Sistema de Busca Inteligente de Produtos (Farmácia)
## Node.js + Embeddings + Gemini + MongoDB (MVC)

Este projeto é um sistema full-stack que utiliza Inteligência Artificial para proporcionar uma busca semântica de produtos farmacêuticos. Ao invés de uma busca simples por palavras-chave, o sistema entende a intenção do usuário (ex: "estou com sintomas de gripe") e sugere os produtos mais relevantes utilizando embeddings e processamento de linguagem natural.

---

## 🎯 Objetivo

Construir um ecossistema inteligente que:
- **Entende Linguagem Natural**: Recebe um pedido do usuário e interpreta o significado usando **embeddings** da Google Generative AI (Gemini).
- **Busca Semântica**: Realiza uma busca por "similaridade de cosseno" no MongoDB para encontrar produtos que tratam os sintomas descritos.
- **Resposta Humanizada**: Utiliza o modelo Gemini para gerar uma **resposta estruturada em JSON** com orientações farmacêuticas éticas e personalizadas.
- **Interface Moderna**: Oferece uma experiência de usuário fluida com React, Framer Motion e Lucide React.

---

## 🏗️ Arquitetura Geral

O sistema segue o padrão **MVC (Model-View-Controller)** no backend e uma estrutura baseada em componentes no frontend.

```mermaid
graph TD
    User((Usuário)) --> Frontend[Frontend React]
    Frontend --> Auth[Auth Middleware]
    Auth --> API[Express API]
    API --> EmbeddingSvc[Embedding Service - Gemini]
    EmbeddingSvc --> VectorSearch[Busca por Similaridade - Cosine Similarity]
    VectorSearch --> MongoDB[(MongoDB Atlas)]
    API --> AISvc[AI Response Service - Gemini Flash]
    AISvc --> Frontend
```

---

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js & Express**: Servidor robusto e escalável.
- **MongoDB & Mongoose**: Banco de dados NoSQL com suporte a armazenamento de vetores (embeddings).
- **Google Generative AI (Gemini)**: Geração de embeddings e respostas inteligentes.
- **JWT (JSON Web Token)**: Autenticação segura de usuários.
- **Bcrypt**: Hashing de senhas para segurança.
- **Nodemailer**: Envio de códigos de verificação por e-mail.

### Frontend
- **React 19 & Vite**: Framework moderno e build tool ultra-rápida.
- **Tailwind CSS**: Estilização responsiva e moderna.
- **Framer Motion**: Animações suaves e interativas.
- **Lucide React**: Biblioteca de ícones elegantes.
- **Axios**: Comunicação com a API.

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos
- Node.js (v18+)
- MongoDB Atlas (ou local)
- API Key do Google Gemini

### 1. Configuração do Backend

Navegue até a pasta `backend` e instale as dependências:
```bash
cd backend
npm install
```

Crie um arquivo `.env` na raiz da pasta `backend` seguindo o exemplo:
```env
PORT=3000
MONGODB_URI=sua_uri_do_mongodb
GEMINI_API_KEY=sua_chave_do_gemini
JWT_SECRET=sua_chave_secreta
HMAC_VERIFICATION_SECRET=sua_chave_hmac
NODE_CODE_SENDING_EMAIL_ADDRESS=seu_email
NODE_CODE_SENDING_EMAIL_PASSWORD=sua_senha_de_app
```

Popule o banco de dados com os produtos e seus respectivos embeddings:
```bash
npm run seed
```

Inicie o servidor:
```bash
npm run dev
```

### 2. Configuração do Frontend

Navegue até a pasta `frontend` e instale as dependências:
```bash
cd ../frontend
npm install
```

Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

O frontend estará disponível em `http://localhost:5173`.

---

## 📂 Estrutura do Projeto

### Backend
- `src/controllers/`: Lógica de controle das rotas.
- `src/models/`: Definição dos esquemas do Mongoose.
- `src/services/`: Integração com Gemini AI e lógica de busca.
- `src/routes/`: Definição dos endpoints da API.
- `scripts/seed.js`: Script para popular o banco com dados iniciais.

### Frontend
- `src/pages/`: Páginas principais (Login, Register, Dashboard, Verify).
- `src/components/`: Componentes reutilizáveis da interface.
- `src/services/`: Chamadas de API usando Axios.

---

## 📝 API Endpoints Principais

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Registro de novo usuário |
| `POST` | `/api/auth/login` | Login e geração de token JWT |
| `POST` | `/api/products/search` | Busca inteligente de produtos (Protegida) |

---

## 🛡️ Segurança e Boas Práticas
- **Helmet**: Proteção de headers HTTP.
- **CORS**: Configuração de origens permitidas.
- **Joi Validation**: Validação de dados de entrada.
- **Error Handling**: Middleware centralizado para tratamento de erros.

---

Desenvolvido por Paulo Cardoso - 2026
