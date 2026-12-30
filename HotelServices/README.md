# HotelServices

Hotel management service for the Airbnb backend project.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- MySQL
- Sequelize
- Zod
- Winston

## Features

- Hotel registration
- Database migrations
- Request validation
- Centralized error handling
- Request logging using correlation IDs
- Database operations using Sequelize

## Project Structure

```text
src/
├── config/
├── controllers/
├── db/
│   ├── migrations/
│   └── models/
├── dtos/
├── middlewares/
├── repositories/
├── routes/
├── services/
├── utils/
├── validators/
└── server.ts
```

## API Endpoints

| Method | Endpoint             | Description              |
| ------ | -------------------- | ------------------------ |
| POST   | `/api/v1/hotels`     | Create a hotel           |
| GET    | `/api/v1/hotels`     | List active hotels       |
| GET    | `/api/v1/hotels/:id` | Get an active hotel      |
| PATCH  | `/api/v1/hotels/:id` | Update an active hotel   |
| DELETE | `/api/v1/hotels/:id` | Soft-delete a hotel      |

### Soft deletion (tombstones)

New hotels start with `deleted_at` set to `NULL`. DELETE sets it to the current
time in one conditional update and keeps the row in MySQL. POST and PATCH
ignore client-supplied `deletedAt` and `deleted_at` fields.

The hotel list excludes deleted rows. GET by ID, PATCH, and DELETE return
`404` for missing or deleted hotels. Repeating DELETE preserves the original
timestamp. Invalid hotel IDs return `400`.

## Getting Started

Install dependencies:

```bash
npm ci
```

Create a `.env` file with the required server and database configuration.

Create the MySQL database and run the migrations:

```bash
npx sequelize-cli db:migrate
```

Start the server:

```bash
npx tsx src/server.ts
```

## Status

Currently in development. Working on hotel CRUD operations before moving to other services.
