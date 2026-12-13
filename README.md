# Airbnb

A backend project inspired by Airbnb, built using a microservices architecture.

## Services

| Service       | Description           | Status         |
| ------------- | --------------------- | -------------- |
| HotelServices | Manages hotel records | In development |

## HotelServices

Built using Node.js, Express, TypeScript, Sequelize and MySQL.

Currently implemented:

- Database configuration and migrations
- Hotel model
- Create Hotel API
- Request validation using Zod
- Request logging with correlation IDs
- Controller, service and repository layers

## Project Structure

```text
Airbnb/
├── HotelServices/
├── .gitignore
└── README.md
```

Each service has its own dependencies and configuration. More services will be added as the project develops.
