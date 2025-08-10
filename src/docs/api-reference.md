# API Reference

## Authentication
The API uses JWT for authentication. Include the token in the `Authorization` header as a Bearer token.

## User Endpoints

### GET /api/users
- **Description**: Retrieve a list of users.
- **Response**: 200 OK
- **Security**: Requires admin role

### POST /api/users
- **Description**: Create a new user.
- **Request**:
  - `name`: string
  - `email`: string
  - `role`: enum (admin, sales, service)
- **Response**: 201 Created
- **Security**: Requires admin role

## Communications Endpoints

### GET /api/communications
- **Description**: Retrieve communication records.
- **Response**: 200 OK
- **Security**: Requires valid JWT

### POST /api/communications
- **Description**: Log a new communication.
- **Request**:
  - `userId`: integer
  - `type`: enum (email, call, chat)
  - `timestamp`: datetime
- **Response**: 201 Created
- **Security**: Requires valid JWT

## Pricing Endpoints

### GET /api/pricing
- **Description**: Retrieve pricing information.
- **Response**: 200 OK
- **Security**: Requires valid JWT

### POST /api/pricing
- **Description**: Update pricing.
- **Request**:
  - `serviceType`: string
  - `price`: float
  - `communicationVolume`: integer
- **Response**: 200 OK
- **Security**: Requires admin role

## Transactions Endpoints

### GET /api/transactions
- **Description**: Retrieve transaction history.
- **Response**: 200 OK
- **Security**: Requires valid JWT

### POST /api/transactions
- **Description**: Log a new transaction.
- **Request**:
  - `userId`: integer
  - `serviceId`: integer
  - `amount`: float
  - `transactionDate`: datetime
- **Response**: 201 Created
- **Security**: Requires valid JWT

## Error Handling
- All endpoints return appropriate HTTP status codes and messages.
- Common errors include 400 Bad Request, 401 Unauthorized, and 404 Not Found.

## Logging
- The API logs all requests and responses for auditing and troubleshooting purposes.
- Sensitive data is masked in logs to ensure privacy.