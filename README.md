# Employee Management API

## Overview

Employee Management API is a RESTful backend application built using Node.js, Express.js, MongoDB, and Mongoose. The project allows users to manage employee records with secure authentication and authorization using JWT.

## Features

* Employee CRUD Operations
* User Registration
* User Login
* JWT Authentication
* Password Hashing using bcrypt
* Protected Routes
* Role-Based Authorization (Admin Access)
* MongoDB Database Integration
* MVC Architecture

## Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT (JSON Web Token)
* bcryptjs
* dotenv

## Project Structure

employee-api/

├── config/

├── controllers/

├── middleware/

├── models/

├── routes/

├── .env

├── server.js

├── package.json

└── README.md

## Installation

1. Clone the repository

```bash
git clone <repository-url>
```

2. Navigate to project folder

```bash
cd employee-api
```

3. Install dependencies

```bash
npm install
```

4. Create a .env file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the server

```bash
node server.js
```

Server will run on:

```text
http://localhost:5000
```

## API Endpoints

### Authentication

#### Register

POST /api/auth/register

#### Login

POST /api/auth/login

### Employees

#### Get All Employees

GET /api/employees

#### Get Employee By ID

GET /api/employees/:id

#### Create Employee

POST /api/employees

#### Update Employee

PUT /api/employees/:id

#### Delete Employee

DELETE /api/employees/:id

## Authentication Flow

1. Register a user.
2. Login with email and password.
3. Receive JWT token.
4. Add token as Bearer Token in requests.
5. Access protected routes.

## Authorization

* Employee Role

  * View employee data

* Admin Role

  * Delete employee records
  * Access admin-protected routes

## Sample Login Request

```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

## Author

Pamulapati Sai Manvitha
SRM University AP
B.Tech Computer Science and Engineering
