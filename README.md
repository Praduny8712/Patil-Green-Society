# Patil Green Society Management System

Full-stack society management application for **Patil Green Society Pune Baner**.

## Tech Stack

- **Frontend:** React.js (Vite), React Router, Fetch API
- **Backend:** Java Spring Boot 3.2, Spring Security, JWT
- **Database:** MySQL

## Prerequisites

- Java 21+
- Node.js 18+
- MySQL 8+

## Database Setup

MySQL credentials: copy `backend/src/main/resources/application.properties.example` to `application.properties` and set your MySQL password.
- Username: `root`
- Database: `patil_green_society` (auto-created)

Optional: Run `database/schema.sql` for schema documentation.

## Default Admin Login

- **Username:** `admin`
- **Password:** `admin123`

## Running the Backend

```bash
cd backend
# If Maven is installed:
mvn spring-boot:run

# Or use Maven Wrapper (after setup):
./mvnw spring-boot:run
```

Backend runs at: http://localhost:8080

## Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:5173

## Features

### Admin Panel
- Flat Owner Management (CRUD, search, pagination, credential generation)
- Maintenance Bill Management
- Society Events Management (with image upload)
- Meeting Management
- Complaint Management (Accept/Reject/Complete)
- Notice Board Management

### Flat Owner Portal
- Profile & Family Details
- Maintenance Bills
- Society Events & Meetings
- Notices
- Complaint Submission & Status Tracking

### Public Homepage
- Society information
- Upcoming events
- Notices
- Latest meetings
- Contact information

## API Base URL

All APIs are prefixed with `/api`. Public endpoints: `/api/public/*`

## Security

- BCrypt password hashing
- JWT-based authentication
- Role-based access (ADMIN / OWNER)
- CORS enabled for React frontend
