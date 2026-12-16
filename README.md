# NexaERP

A small ERP system for managing products, customers, suppliers, sales orders, and invoices, with role-based access.

## Features

- Login with JWT authentication and roles (ADMIN, MANAGER, STAFF)
- Product, customer, and supplier management (CRUD)
- Sales orders that reduce stock in a database transaction
- Invoice generation for each order
- Dashboard showing products, low-stock items, and total sales

## Tech Stack

- **Frontend:** Next.js (React), Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** PostgreSQL with Prisma ORM
- **Auth:** JWT and bcrypt

## Project Structure

```
nexaerp/
├── backend/    # Express API, Prisma schema, auth and routes
└── frontend/   # Next.js web app
```

## Getting Started

### Prerequisites
- Node.js
- PostgreSQL

### 1. Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/nexaerp"
JWT_SECRET="a-long-random-string"
PORT=5000
```

Create the database tables and start the API:

```bash
npx prisma migrate dev
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000 and log in. Register the first user through the API, which becomes ADMIN.

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/products | Any logged-in user |
| POST/PUT | /api/products | ADMIN, MANAGER |
| DELETE | /api/products/:id | ADMIN |
| GET/POST | /api/orders | Any logged-in user |
| POST | /api/orders/:id/invoice | ADMIN, MANAGER |

## Future Improvements

- Payroll and accounting
- Multi-branch support
- Stock movement history
- PDF invoices