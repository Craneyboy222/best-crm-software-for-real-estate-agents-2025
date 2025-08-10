#!/bin/bash

# Database seeding script for the enterprise application

# Seed the database with initial data using a tool like Knex.js or Sequelize

# Example using Knex.js
knex seed:run --knexfile knexfile.js

# Print seeding completion message
echo "Database seeding complete!"