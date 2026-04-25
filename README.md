# Expense Tracker API

A simple Express.js API for managing personal expenses with middleware support for logging and authentication.

## Features

- CRUD operations for expenses
- Middleware (Logging & Authentication)
- Input validation
- UUID-based expense IDs

## Endpoints

- `GET /expenses` - Get all expenses
- `POST /expenses` - Create a new expense
- `PUT /expenses/:id` - Update an expense
- `DELETE /expenses/:id` - Delete an expense

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

The server will run on `http://localhost:3000`

## API Usage

### Authentication

All requests require an `Authorization` header:

```bash
curl -H "Authorization: Bearer token" http://localhost:3000/expenses
```

### Create Expense

```bash
curl -X POST http://localhost:3000/expenses \
  -H "Authorization: Bearer token" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Lunch",
    "amount": 15.50,
    "category": "food",
    "date": "2024-01-15"
  }'
```

### Get All Expenses

```bash
curl -H "Authorization: Bearer token" http://localhost:3000/expenses
```

### Update Expense

```bash
curl -X PUT http://localhost:3000/expenses/{id} \
  -H "Authorization: Bearer token" \
  -H "Content-Type: application/json" \
  -d '{"amount": 20.00}'
```

### Delete Expense

```bash
curl -X DELETE http://localhost:3000/expenses/{id} \
  -H "Authorization: Bearer token"
```

## Project Structure

```
expense-tracker-api/
├── middleware/
│   ├── logger.js
│   └── auth.js
├── routes/
│   └── expenses.js
├── app.js
├── package.json
└── README.md
```
