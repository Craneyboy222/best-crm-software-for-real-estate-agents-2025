#!/bin/bash

# Setup script for the enterprise application

# Ensure the script is being run with necessary privileges
if [ "$EUID" -ne 0 ]; then
  echo "Please run as root"
  exit
fi

# Update and install necessary packages
apt-get update
apt-get install -y nodejs npm postgresql postgresql-contrib

# Install PM2 for process management
npm install -g pm2

# Navigate to the application directory
cd /path/to/your/application

# Install Node.js dependencies
npm install

# Setup environment variables
cp .env.example .env

# Generate JWT secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))" > jwtsecret.txt

# Initialize the database
sudo -u postgres psql -c "CREATE DATABASE klipy_db;"

# Run migrations and seed the database
./scripts/migrate.sh
./scripts/seed.sh

# Start the application
pm2 start server.js --name klipy_app

# Save the PM2 process list
pm2 save

# Print completion message
echo "Setup complete!"