-- =========================================
-- MedNex HMS Seed Data
-- =========================================

-- =============================
-- 1️⃣ Hospital A - Users
-- =============================
INSERT INTO hospital_a.users (username, email, password, role) VALUES
('admin_a', 'admin@hospitala.com', 'password123', 'ADMIN'),
('doctor_a1', 'doctor1@hospitala.com', 'password123', 'DOCTOR'),
('doctor_a2', 'doctor2@hospitala.com', 'password123', 'DOCTOR'),
('nurse_a1', 'nurse1@hospitala.com', 'password123', 'NURSE');

-- =============================
-- 2️⃣ Hospital A - Patients
-- =============================
INSERT INTO hospital_a.patients (name, age, gender, medical_history, created_by) VALUES
('John Doe', 30, 'Male', '{"allergies": "Penicillin", "conditions": ["Diabetes"]}', 1),
('Jane Smith', 25, 'Female', '{"allergies": "None", "conditions": ["Asthma"]}', 1),
('Robert Brown', 40, 'Male', '{"allergies": "Peanuts", "conditions": []}', 2);

-- =============================
-- 3️⃣ Hospital A - Appointments
-- =============================
INSERT INTO hospital_a.appointments (patient_id, doctor_id, date, time, reason, duration) VALUES
(1, 2, '2026-02-05', '10:00', 'Regular Checkup', 30),
(2, 3, '2026-02-06', '11:30', 'Asthma Followup', 30),
(3, 2, '2026-02-07', '14:00', 'Diabetes Review', 45);

-- =============================
-- 4️⃣ Hospital B - Users
-- =============================
INSERT INTO hospital_b.users (username, email, password, role) VALUES
('admin_b', 'admin@hospitalb.com', 'password123', 'ADMIN'),
('doctor_b1', 'doctor1@hospitalb.com', 'password123', 'DOCTOR'),
('nurse_b1', 'nurse1@hospitalb.com', 'password123', 'NURSE');

-- =============================
-- 5️⃣ Hospital B - Patients
-- =============================
INSERT INTO hospital_b.patients (name, age, gender, medical_history, created_by) VALUES
('Alice Johnson', 35, 'Female', '{"allergies": "None", "conditions": ["Hypertension"]}', 1),
('Bob Williams', 50, 'Male', '{"allergies": "Sulfa Drugs", "conditions": ["Arthritis"]}', 2);

-- =============================
-- 6️⃣ Hospital B - Appointments
-- =============================
INSERT INTO hospital_b.appointments (patient_id, doctor_id, date, time, reason, duration) VALUES
(1, 2, '2026-02-05', '09:30', 'Hypertension Check', 30),
(2, 2, '2026-02-06', '13:00', 'Arthritis Followup', 30);
