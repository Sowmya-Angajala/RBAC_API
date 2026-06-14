# Backend RBAC API

A secure REST API for a Project Management System built with Node.js, Express, MongoDB, JWT Authentication, and Role-Based Access Control (RBAC).

---

## Features

### Authentication

* User Registration
* User Login
* Access Token Authentication
* Refresh Token Flow
* Logout with Refresh Token Revocation

### Authorization & RBAC

#### USER

* View own profile
* Update own profile
* View projects

#### MANAGER

* Everything USER can do
* Create projects
* Update own projects

#### ADMIN

* Everything MANAGER can do
* Delete projects
* View all users
* Change user roles

### Security

* Password Hashing using bcryptjs
* JWT Authentication
* Refresh Token Protection
* Input Validation using express-validator
* Environment Variables
* Global Error Handling Middleware
* Proper HTTP Status Codes

---

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* express-validator
* dotenv
* nodemon

---

## Project Structure

backend/

├── src/

│ ├── config/

│ ├── controllers/

│ ├── middleware/

│ ├── models/

│ ├── routes/

│ ├── utils/

│ ├── validators/

│ ├── app.js

│ └── server.js

├── .env

├── .env.example

├── package.json

└── README.md

---

## Installation

### Clone Repository

```bash
git clone <repository-url>

cd backend
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file using `.env.example`

```bash
cp .env.example .env
```

### Run Server

Development

```bash
npm run dev
```

Production

```bash
npm start
```

Server runs on:

```text
http://localhost:5000
```

---

## Environment Variables

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_Mongodb_url

ACCESS_TOKEN_SECRET=your_access_secret

REFRESH_TOKEN_SECRET=your_refresh_secret

ACCESS_TOKEN_EXPIRES=15m

REFRESH_TOKEN_EXPIRES=7d
```

---

# API Documentation

Base URL

```text
http://localhost:5000/api
```

---

## Authentication APIs

### Register

POST /auth/register

Request

```json
{
  "name": "deepu",
  "email": "deepu@gmail.com",
  "password": "050505"
}
```

Response

```json
{
    "success": true,
    "message": "User registered successfully"
}
```

---

### Login

POST /auth/login

Request

```json
{
    "email":"deepu@gmail.com",
    "password": "050505"
}
```

Response

```json
{
  "success": true,
  "accessToken": "jwt_token",
  "refreshToken": "refresh_token"
}
```

---

### Refresh Token

POST /auth/refresh-token

Request

```json
{
  "refreshToken": "refresh_token"
}
```

Response

```json
{
  "success": true,
  "accessToken": "new_access_token"
}
```

---

### Logout

POST /auth/logout

Request

```json
{
  "refreshToken": "refresh_token"
}
```

Response

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## User APIs

Authorization Header

```http
Authorization: Bearer <access_token>
```

### Get Profile

GET /users/profile

Response

```json
{
    "success": true,
    "data": {
        "_id": "...",
        "name": "deepu",
        "email": "deepu@gmail.com",
        "role": "USER",
        "createdAt": "2026-06-14T04:55:54.066Z",
        "updatedAt": "2026-06-14T04:55:54.066Z",
        "__v": 0
    }
}
```

---

### Update Profile

PUT /users/profile

Request

```json
{
  "name": "Updated Name"
}
```

---

### Get All Users

ADMIN only

GET /users

---

### Change User Role

ADMIN only

PUT /users/:id/role

Request

```json
{
  "role": "MANAGER"
}
```

---

## Project APIs

Authorization Header

```http
Authorization: Bearer <access_token>
```

### Get All Projects

GET /projects

Access:

* USER
* MANAGER
* ADMIN

---

### Create Project

POST /projects

Access:

* MANAGER
* ADMIN

Request

```json
{
  "title": "RBAC Assignment",
  "description": "Backend project"
}
```

---

### Update Project

PUT /projects/:id

Access:

* Project Owner (MANAGER)
* ADMIN

Request

```json
{
  "title": "Updated Project",
  "description": "Updated Description"
}
```

---

### Delete Project

DELETE /projects/:id

Access:

* ADMIN only

---

## Test Accounts

Create these users after registration and update roles directly in MongoDB.

### Admin

```json
{
  "email": "admin@example.com",
  "password": "Password123"
}
```

Role:

```text
ADMIN
```

### Manager

```json
{
  "email": "manager@example.com",
  "password": "Password123"
}
```

Role:

```text
MANAGER
```

### User

```json
{
  "email": "user@example.com",
  "password": "Password123"
}
```

Role:

```text
USER
```

---

## Security Measures Implemented

* Password Hashing using bcryptjs
* JWT Access Token Authentication
* Refresh Token Verification
* Refresh Token Revocation on Logout
* Input Validation
* Role-Based Access Control
* Global Error Handling Middleware
* Protected Routes
* Environment Variable Configuration
* Hidden Password Fields in API Responses

---

## Author

Sowmya Angajala
