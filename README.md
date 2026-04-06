# Finance Data Processing and Access Control Dashboard Backend

Production-ready backend built with Node.js, Express, MongoDB, JWT authentication, role-based access control, and aggregation-powered dashboard APIs.

## Features

- Clean architecture with separated config, controllers, services, models, routes, middlewares, validators, constants, and docs.
- JWT authentication with bcrypt password hashing and token expiry.
- Role-based access for `ADMIN`, `ANALYST`, and `VIEWER`.
- User management with role assignment and activate/deactivate flows.
- Financial records with filtering, pagination, search, and soft delete.
- Dashboard summary endpoints using MongoDB aggregation pipelines.
- Global error handling, validation, rate limiting, logging, and Swagger UI.
- Postman collection and environment example included.

## Project Structure

```text
.
├── package.json
├── .env.example
├── server.js
├── src
│   ├── app.js
│   ├── config
│   ├── constants
│   ├── controllers
│   ├── docs
│   ├── middlewares
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   └── validators
└── tests
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string and JWT secret.

4. Start the app:

```bash
npm run dev
```

Or in production:

```bash
npm start
```

## Default Admin Bootstrap

On server startup, the app seeds a default admin user if `DEFAULT_ADMIN_EMAIL` and `DEFAULT_ADMIN_PASSWORD` are configured and no matching user exists.

## API Base URL

`/api/v1`

## Authentication Endpoints

### `POST /auth/login`

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

### `POST /auth/register`

Admin-only.

```json
{
  "name": "Jane Analyst",
  "email": "jane@example.com",
  "password": "StrongPass@123",
  "role": "ANALYST"
}
```

## User Management Endpoints

### `GET /users`

Admin-only. Fetch all users.

### `PATCH /users/:userId/role`

```json
{
  "role": "VIEWER"
}
```

### `PATCH /users/:userId/status`

```json
{
  "isActive": false
}
```

## Financial Records Endpoints

### `POST /records`

Accessible by `ADMIN` and `ANALYST`.

```json
{
  "amount": 2500,
  "type": "income",
  "category": "Consulting",
  "date": "2026-04-01T00:00:00.000Z",
  "notes": "April client retainer"
}
```

### `GET /records`

Query params:

- `page`
- `limit`
- `type`
- `category`
- `startDate`
- `endDate`
- `search`

### `GET /records/:recordId`

### `PUT /records/:recordId`

Accessible by `ADMIN` and `ANALYST`.

### `DELETE /records/:recordId`

Accessible by `ADMIN` only. Performs soft delete.

## Dashboard Endpoint

### `GET /dashboard/summary`

Returns total income, total expenses, net balance, category-wise aggregation, recent transactions, and monthly trends.

## Standard Response Format

```json
{
  "success": true,
  "message": "Message",
  "data": {}
}
```

## Swagger Docs

Available at `/api/docs`

## Testing

```bash
npm test
```

## Deployment Notes

- Works on Render, Railway, or any Node.js host with MongoDB access.
- Set `NODE_ENV=production` and a strong `JWT_SECRET`.
- Prefer managed MongoDB and secure network access rules in production.
