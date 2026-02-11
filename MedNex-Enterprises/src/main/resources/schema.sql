CREATE TABLE IF NOT EXISTS tenants (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    schema_name VARCHAR(100) UNIQUE NOT NULL
);

INSERT INTO tenants (name, schema_name) VALUES
('Hospital_A', 'hospital_a'),
('Hospital_B', 'hospital_b');
