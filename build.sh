#!/bin/bash

# Memory optimization script for Amplify builds
echo "Starting optimized build process..."

# Set memory limits
export NODE_OPTIONS="--max-old-space-size=8192 --max-semi-space-size=512 --optimize-for-size --gc-interval=100"

# Clean previous builds
echo "Cleaning previous builds..."
rm -rf .next
rm -rf node_modules/.cache

# Install dependencies with memory optimization
echo "Installing dependencies..."
yarn install --frozen-lockfile --network-timeout 1000000 --prefer-offline

# Build with memory optimization
echo "Building application..."
yarn build:amplify

echo "Build completed successfully!"
