# NestJS Backend API Assessment

A robust, production-ready backend API built entirely with the **NestJS** framework. It acts as a comprehensive solution for managing Users and Tasks mapped carefully to a native **PostgreSQL** database.

## 🚀 Features
- **NestJS Framework:** Fast, testable, strictly-typed Express wrapper.
- **PostgreSQL & TypeORM:** Elegant Object Relational Mapping connecting to a SQL backend.
- **JWT Authentication:** Stateful user session management and password hashing via `bcrypt`.
- **Global Validation Pipes:** Secures all request inputs using `class-validator`.
- **Swagger Documentation:** Generates a dynamic API interface on the fly.
- **Unit Testing:** Comprehensive test suites mocking service logic via Jest.

---

## 🛠️ Requirements & Setup

### Database
This API requires **PostgreSQL** to be running on localized infrastructure. 

### 1. Installation Environment
Clone the repository and install dependencies:
```bash
npm install
```

### 2. Environment Variables
Copy the `.env.example` file and configure it with your system configurations. 
```bash
cp .env.example .env
```
Ensure your Postgres Database connects to the credentials outlined in `.env`.

### 3. Start Development Server
```bash
# Boot the application
npm run start:dev
```
The application will boot onto `http://localhost:3000`.

---

## 📖 API Documentation (Swagger)

Once the application is running, navigate directly to dynamic documentation:
**[http://localhost:3000/api/docs](http://localhost:3000/api/docs)**

## 🧪 Testing

To run the automated test suite, spanning Controllers functionality and Service injection logic:
```bash
npm run test
```
