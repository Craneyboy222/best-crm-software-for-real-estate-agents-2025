#!/bin/bash

# Deployment script for the enterprise application

# Pull the latest changes from the repository
git pull origin main

# Install new Node.js dependencies
npm install

# Build the application
./scripts/build.sh

# Restart the application using PM2
pm2 restart klipy_app

# Print deployment success message
echo "Deployment successful!"