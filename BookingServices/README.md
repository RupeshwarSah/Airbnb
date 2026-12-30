# BookingServices

Booking management service for the Airbnb backend project. It will handle booking creation, confirmation, cancellation and reservation management.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- Zod
- Winston
- MySQL (planned)
- Prisma ORM (planned)

## Current Features

- Express and TypeScript server setup
- Request validation using Zod
- Centralized error handling
- Request logging using Winston
- Correlation IDs using AsyncLocalStorage
- Versioned API routing

## Getting Started

Install the dependencies:

```bash
npm ci
```

Create a `.env` file in the BookingServices directory and configure the server port:

```env
PORT=3001
```

Start the development server using the development script defined in `package.json`.

## Planned Features

- Database configuration using Prisma and MySQL
- Booking and idempotency key models
- Booking creation and finalization
- Idempotent booking operations
- Database transactions and concurrency control
- Prevention of conflicting room reservations
- Booking cancellation and expiration
- Communication with HotelServices

## Status

In development. Currently setting up the service foundation and database integration.
