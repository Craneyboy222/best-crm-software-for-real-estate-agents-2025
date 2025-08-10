#!/bin/bash

# Build script for the enterprise application

# Run build process for the frontend
npm run build

# Transpile backend code (if necessary)
# Babel or other transpilers can be used here
npm run build-backend

# Print build completion message
echo "Build successful!"