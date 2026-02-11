#!/bin/bash

# ======================================
# MedNex HMS DB Migration Script
# ======================================

# Database credentials
DB_HOST="localhost"
DB_PORT="5432"
DB_NAME="mednex"
DB_USER="postgres"
DB_PASSWORD="postgres"

# SQL files
INIT_FILE="./init-tenants.sql"
SEED_FILE="./seed-data.sql"

# Export password for psql
export PGPASSWORD=$DB_PASSWORD

echo "=============================="
echo "Running MedNex HMS DB Migration"
echo "=============================="

# 1️⃣ Run init-tenants.sql
if [ -f "$INIT_FILE" ]; then
  echo "Initializing tenants..."
  psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f $INIT_FILE
else
  echo "ERROR: $INIT_FILE not found!"
  exit 1
fi

# 2️⃣ Run seed-data.sql
if [ -f "$SEED_FILE" ]; then
  echo "Seeding sample data..."
  psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f $SEED_FILE
else
  echo "WARNING: $SEED_FILE not found. Skipping seed data."
fi

echo "✅ DB Migration Completed!"
