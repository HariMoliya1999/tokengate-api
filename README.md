# tokengate-api

![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen) ![License](https://img.shields.io/badge/license-MIT-blue) ![Version](https://img.shields.io/badge/version-1.0.0-informational)

A lightweight REST API for managing API key issuance, validation, and rate limiting — built with Express.js and JWT.

---

## Features

- 🔐 JWT-based authentication for clients
- 🗝️ API key generation and revocation
- 🚦 Built-in rate limiting per IP
- ✅ Token verification endpoint
- 🧪 Full test suite with Jest & Supertest

---

## Getting Started

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x

### Installation

```bash
git clone https://github.com/your-username/tokengate-api.git
cd tokengate-api
npm install
cp .env.example .env
```

Edit `.env` and set your `JWT_SECRET` before starting.

### Running

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

The server starts on `http://localhost:3000`.

---

## API Reference

### Health Check

```
GET /health
```

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/token` | Issue a JWT |
| POST | `/api/auth/verify` | Verify a JWT |

**Issue a token:**

```bash
curl -X POST http://localhost:3000/api/auth/token \
  -H "Content-Type: application/json" \
  -d '{"clientId": "my-app", "clientSecret": "demo-secret"}'
```

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "type": "Bearer",
  "expiresIn": "7d"
}
```

### API Keys

All `/api/keys` routes require a `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/keys` | List all keys |
| POST | `/api/keys` | Create a new key |
| DELETE | `/api/keys/:id` | Revoke a key |

**Create a key:**

```bash
curl -X POST http://localhost:3000/api/keys \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{"label": "production-service"}'
```

```json
{
  "id": "a1b2c3d4e5f6",
  "key": "tkg_abc123...",
  "label": "production-service",
  "createdAt": "2024-03-15T10:00:00.000Z"
}
```

> ⚠️ The raw key is shown **only once** at creation time. Store it securely.

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Server port |
| `JWT_SECRET` | — | Secret for signing JWTs (**required**) |
| `JWT_EXPIRES_IN` | `7d` | JWT expiry duration |
| `RATE_LIMIT_WINDOW_MS` | `60000` | Rate limit window in ms |
| `RATE_LIMIT_MAX` | `100` | Max requests per window |

---

## Testing

```bash
npm test
```

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you'd like to change.

---

## License

[MIT](./LICENSE)
