-- =============================
-- 1️⃣ Create schemas for tenants
-- =============================

CREATE SCHEMA IF NOT EXISTS hospital_a;
CREATE SCHEMA IF NOT EXISTS hospital_b;

-- =============================
-- 2️⃣ Create tables in Hospital A
-- =============================

-- Users table
CREATE TABLE IF NOT EXISTS hospital_a.users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Patients table
CREATE TABLE IF NOT EXISTS hospital_a.patients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT,
    gender VARCHAR(10),
    medical_history JSONB,
    created_by INT REFERENCES hospital_a.users(id),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Appointments table
CREATE TABLE IF NOT EXISTS hospital_a.appointments (
    id SERIAL PRIMARY KEY,
    patient_id INT REFERENCES hospital_a.patients(id),
    doctor_id INT REFERENCES hospital_a.users(id),
    date DATE NOT NULL,
    time TIME NOT NULL,
    reason VARCHAR(255),
    duration INT DEFAULT 30,
    created_at TIMESTAMP DEFAULT NOW()
);

-- =============================
-- 3️⃣ Create tables in Hospital B (same structure)
-- =============================

-- Users table
CREATE TABLE IF NOT EXISTS hospital_b.users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Patients table
CREATE TABLE IF NOT EXISTS hospital_b.patients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT,
    gender VARCHAR(10),
    medical_history JSONB,
    created_by INT REFERENCES hospital_b.users(id),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Appointments table
CREATE TABLE IF NOT EXISTS hospital_b.appointments (
    id SERIAL PRIMARY KEY,
    patient_id INT REFERENCES hospital_b.patients(id),
    doctor_id INT REFERENCES hospital_b.users(id),
    date DATE NOT NULL,
    time TIME NOT NULL,
    reason VARCHAR(255),
    duration INT DEFAULT 30,
    created_at TIMESTAMP DEFAULT NOW()
);

-- =============================
-- 4️⃣ Optional: Seed sample users
-- =============================

INSERT INTO hospital_a.users (username, email, password, role) VALUES
('admin_a', 'admin@hospitala.com', 'password123', 'ADMIN'),
('doctor_a', 'doctor@hospitala.com', 'password123', 'DOCTOR');

INSERT INTO hospital_b.users (username, email, password, role) VALUES
('admin_b', 'admin@hospitalb.com', 'password123', 'ADMIN'),
('doctor_b', 'doctor@hospitalb.com', 'password123', 'DOCTOR');
