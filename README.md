# Tashkeel Backend

A REST API built with **Express** and **TypeScript**. Handles user authentication, file uploads, and AI message generation. Uses **PostgreSQL** via **Prisma ORM**.

---

## Tech Stack

- Node.js + Express v5
- TypeScript
- Prisma v7 (PostgreSQL)
- Zod (request validation)
- JWT (authentication)
- Multer (file uploads)
- Helmet + CORS (basic security)

---

## Getting Started

### 1. Clone and install

```bash
git clone <repo-url>
cd backend
npm install
```

### 2. Set up environment variables

Create a `.env` file in the root:

```env
PORT=5000
NODE_ENV=development

DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/TASHKEEL

JWT_ACCESS_KEY=your_access_secret
JWT_REFRESH_KEY=your_refresh_secret

AI_GATEWAY_URL=https://your-ai-gateway-url
AI_API_KEY=your_api_key
```

### 3. Run migrations

```bash
npx prisma migrate dev
```

### 4. Start the server

```bash
npm run dev
```

Server runs at `http://localhost:5000`.

---

## API Endpoints

### Auth — `/api/auth`

| Method | Path        | Description         | Auth required |
| ------ | ----------- | ------------------- | ------------- |
| POST   | `/register` | Create a new user   | No            |
| POST   | `/login`    | Login and get token | No            |

### File Upload — `/api/upload`

| Method | Path      | Description            | Auth required |
| ------ | --------- | ---------------------- | ------------- |
| POST   | `/upload` | Upload a 3D model file | Yes           |

Accepted formats: `.stl`, `.step`, `.dxf`, `.obj`, `.3mf` (max 10MB)

### Messages — `/api/generate`

| Method | Path        | Description                   | Auth required |
| ------ | ----------- | ----------------------------- | ------------- |
| POST   | `/generate` | Send messages to the AI model | Yes           |

### History — `/api/history`

| Method | Path       | Description              | Auth required |
| ------ | ---------- | ------------------------ | ------------- |
| GET    | `/history` | Get your message history | Yes           |

---

## Authentication

Protected routes require a Bearer token:

```http
Authorization: Bearer <your_access_token>
```

---

## Running with Docker

Start the containers:

```bash
docker compose up --build
```

After the containers are running (first time only), apply database migrations:

```bash
docker compose exec app npx prisma migrate deploy
```

To stop the containers:

```bash
docker compose down
```

---

## Project Structure

```
src/
├── config/
├── controllers/
├── middlewares/
├── routes/
├── types/
├── validations/
├── utils/
├── app.ts
└── server.ts
prisma/
└── schema.prisma
uploads/
```

---

## Notes

- Uploaded files are saved in `uploads/`.
- Refresh token stored as `httpOnly` cookie.
- All errors go through a centralized handler.
