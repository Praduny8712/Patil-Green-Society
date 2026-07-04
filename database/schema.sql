-- Patil Green Society Management System Database Schema
-- MySQL Database: patil_green_society

CREATE DATABASE IF NOT EXISTS patil_green_society;
USE patil_green_society;

-- Tables are auto-created by JPA Hibernate (ddl-auto=update)
-- This script documents the schema structure

/*
TABLE: admins
- id (BIGINT, PK, AUTO_INCREMENT)
- username (VARCHAR, UNIQUE, NOT NULL)
- password (VARCHAR, NOT NULL) -- BCrypt hashed
- name (VARCHAR, NOT NULL)
- email (VARCHAR)
- created_at (DATETIME)

TABLE: flat_owners
- id (BIGINT, PK, AUTO_INCREMENT)
- flat_number (VARCHAR, UNIQUE, NOT NULL)
- owner_name (VARCHAR, NOT NULL)
- mobile (VARCHAR, NOT NULL)
- email (VARCHAR, UNIQUE)
- password (VARCHAR, NOT NULL) -- BCrypt hashed
- login_id (VARCHAR, UNIQUE, NOT NULL)
- flat_type (VARCHAR)
- address (TEXT)
- number_of_people (INT)
- profile_photo (VARCHAR)
- created_at (DATETIME)

TABLE: family_members
- id (BIGINT, PK, AUTO_INCREMENT)
- flat_owner_id (BIGINT, FK -> flat_owners.id)
- member_name (VARCHAR, NOT NULL)
- age (INT)
- relation (VARCHAR)
- mobile (VARCHAR)

TABLE: maintenance_bills
- id (BIGINT, PK, AUTO_INCREMENT)
- flat_owner_id (BIGINT, FK -> flat_owners.id)
- flat_number (VARCHAR, NOT NULL)
- owner_name (VARCHAR, NOT NULL)
- amount (DECIMAL, NOT NULL)
- due_date (DATE, NOT NULL)
- payment_status (ENUM: PENDING, PAID, OVERDUE)
- created_at (DATETIME)

TABLE: events
- id (BIGINT, PK, AUTO_INCREMENT)
- event_name (VARCHAR, NOT NULL)
- date (DATE, NOT NULL)
- time (TIME, NOT NULL)
- location (VARCHAR)
- description (TEXT)
- event_image (VARCHAR)
- created_at (DATETIME)

TABLE: meetings
- id (BIGINT, PK, AUTO_INCREMENT)
- title (VARCHAR, NOT NULL)
- date (DATE, NOT NULL)
- time (TIME, NOT NULL)
- location (VARCHAR)
- agenda (TEXT)
- description (TEXT)
- created_at (DATETIME)

TABLE: complaints
- id (BIGINT, PK, AUTO_INCREMENT)
- flat_owner_id (BIGINT, FK -> flat_owners.id)
- title (VARCHAR, NOT NULL)
- description (TEXT, NOT NULL)
- status (ENUM: PENDING, ACCEPTED, REJECTED, COMPLETED)
- admin_remarks (TEXT)
- created_at (DATETIME)
- updated_at (DATETIME)

TABLE: notices
- id (BIGINT, PK, AUTO_INCREMENT)
- title (VARCHAR, NOT NULL)
- content (TEXT, NOT NULL)
- notice_type (ENUM: SOCIETY_NOTICE, IMPORTANT_INFORMATION, EMERGENCY_UPDATE)
- created_at (DATETIME)
*/

-- Default admin is seeded by Spring Boot DataInitializer
-- Username: admin
-- Password: admin123
