# Task Tracker Simplificado (Monorepo)

Monorepo contendo:

| Pasta | Stack | Descrição |
|-------|-------|-----------|
| `backend/` | NestJS + Mongoose | API REST para gerenciar tarefas |
| `frontend/` | Next.js (App Router) | Interface web para listar/criar tarefas |
| `types/` | (shared) | Tipos compartilhados futuros |

## 🎯 Objetivo
Implementar um Task Tracker mínimo (criar e listar tarefas) com uma API NestJS conectada ao MongoDB e um frontend Next.js consumindo essa API. O foco é prática de integração full-stack no bootcamp.

---

## 📦 Tecnologias Principais
- **Backend:** NestJS 11, Mongoose, Swagger
- **Frontend:** Next.js 15 (App Router), React 19, Tailwind CSS (config inicial)

---

## 🔐 Variáveis de Ambiente
Backend (`backend/.env`):
```
PORT=8000
NODE_ENV=development
MONGODB_URI=mongodb+srv://nitech-bootcamp:hioNANA81sPD52ju@cluster0.tkusj3h.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
CORS_ORIGIN=http://localhost:3000
THROTTLE_TTL=60000
THROTTLE_LIMIT=10
THROTTLE_BLOCK_DURATION=5000
```

Frontend (`frontend/.env.local`):

```
NEXT_PUBLIC_API_BASE=http://localhost:8000
```

---

## 🧭 Fluxo de Desenvolvimento (Visão Rápida)
1. Subir MongoDB (local ou Docker)
2. Iniciar API Nest (`backend`)
3. Confirmar docs: http://localhost:8000/docs
4. Iniciar Front (`frontend`)
5. Criar tarefas pelo front e verificar persistência

---

## ✅ Checklist de Integração Monorepo

### 1. Preparação do Ambiente
- [ ] Clonar repositório
- [ ] Instalar dependências backend (`cd backend && npm install`)
- [ ] Instalar dependências frontend (`cd frontend && npm install`)
- [ ] Criar `backend/.env` baseado em `.env.example`
- [ ] Criar `frontend/.env.local` com `NEXT_PUBLIC_API_BASE`

### 2. API (NestJS)
- [ ] Confirmar porta configurada (`PORT=8000`)
- [ ] Criar Schema/Model `Task` (pode criar interface para o schema em /types na raiz)
  - Campos: `title (string)`, `description (string)`, `createdAt (Date)`
- [ ] Criar DTO de criação (`CreateTaskDto`)
- [ ] Criar Service com métodos: `create()`, `findAll()`
- [ ] Criar Controller `/tasks` com:
  - [ ] `POST /tasks` -> valida dados e retorna task criada
  - [ ] `GET /tasks` -> retorna lista ordenada por `createdAt desc`
- [ ] Registrar módulo `TasksModule` em `AppModule`
- [ ] Adicionar Swagger decorators (`@ApiTags('tasks')`)

### 3. Frontend (Next.js)
- [ ] Usar de base o tipo `Task` criado na pasta /types na raiz 
- [ ] Criar função fetch: `GET /tasks`
- [ ] Criar action/fetch para `POST /tasks`
- [ ] Página principal: formulário + listagem
  - [ ] Inputs controlados: título, descrição
  - [ ] Submit cria tarefa e limpa campos
  - [ ] Lista atualiza sem reload (state ou revalidação)

### 4. Comunicação Front <-> Back
- [ ] Variável `NEXT_PUBLIC_API_BASE` usada em fetch
- [ ] Tratar erro de rede (exibir mensagem simples)
- [ ] Conferir CORS liberado (`CORS_ORIGIN`)

### 5. Qualidade e Dev Experience
- [ ] Rodar lint backend (`npm run lint`)
- [ ] Rodar lint frontend (`npm run lint`)
- [ ] Swagger acessível (`/docs`)

### 6. Teste Manual Final
- [ ] Criar 3 tarefas e confirmar ordem (mais recente primeiro)
- [ ] Atualizar página e validar persistência
- [ ] Testar retorno vazio (limpar base ou usar nova collection)

---

## 🚀 Comandos Úteis
Backend:
```
cd backend
npm run start:dev
```
Frontend:
```
cd frontend
npm run dev
```

Swagger: `http://localhost:8000/docs`

---

## 🕒 Sugestão de Roteiro (Live 2h)
1. (20m) Visão geral + dividir squads
2. (30m) Model + CRUD básico backend
3. (30m) Tela + integração front
4. (20m) Ajustes finais
6. (20m) Extras / dúvidas

---

## 🤝 Contribuição
1. Criar branch: `feat/nome-feature`
2. Commits pequenos e claros
3. Pull Request com descrição objetiva

---

## 💡 Dicas Rápidas
- Se o front não consegue acessar a API: ver console + CORS.
- Se Mongo não conecta: testar `mongo` CLI ou trocar `localhost` por `127.0.0.1`.
- Usar `Swagger` para inspecionar antes de integrar no front.

---

Bom código! 🚀
