# API Endpoints Documentation

## User Endpoints

### GET /api/users
- **Description**: Retrieve a list of users.
- **Response**: 200 OK

### POST /api/users
- **Description**: Create a new user.
- **Request Body**:
  - `name`: string
  - `email`: string
  - `role`: enum (admin, sales, service)
- **Response**: 201 Created

## Communications Endpoints

### GET /api/communications
- **Description**: Retrieve communication records.
- **Response**: 200 OK

### POST /api/communications
- **Description**: Log a new communication.
- **Request Body**:
  - `userId`: integer
  - `type`: enum (email, call, chat)
  - `timestamp`: datetime
- **Response**: 201 Created

## Pricing Endpoints

### GET /api/pricing
- **Description**: Retrieve pricing information.
- **Response**: 200 OK

### POST /api/pricing
- **Description**: Update pricing.
- **Request Body**:
  - `serviceType`: string
  - `price`: float
  - `communicationVolume`: integer
- **Response**: 200 OK

## Transactions Endpoints

### GET /api/transactions
- **Description**: Retrieve transaction history.
- **Response**: 200 OK

### POST /api/transactions
- **Description**: Log a new transaction.
- **Request Body**:
  - `userId`: integer
  - `serviceId`: integer
  - `amount`: float
  - `transactionDate`: datetime
- **Response**: 201 Created