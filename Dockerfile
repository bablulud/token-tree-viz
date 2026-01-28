# Multi-stage build: Build React app first, then Python app
FROM node:18-alpine AS frontend-builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# Copy source files and build
# CRITICAL: Must copy templates because tailwind.config.js scans them for class names!
COPY src/ ./src/
COPY templates/ ./templates/
COPY vite.config.js tailwind.config.js postcss.config.js ./
RUN npm run build -- --logLevel info

# Python app stage
FROM python:3.9-slim

WORKDIR /app

# Install Python dependencies
COPY requirements.txt requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Install gunicorn
RUN pip install gunicorn

# Copy Python application files
COPY app.py token_tree.py token_tree_builder.py ./
COPY templates/ ./templates/

# Copy built React app from frontend-builder stage
COPY --from=frontend-builder /app/static/ ./static/

# Cloud Run requires the PORT environment variable
ENV PORT=8080

# Use PORT environment variable for Cloud Run compatibility
CMD exec gunicorn --bind 0.0.0.0:$PORT --workers 1 --threads 8 --timeout 0 app:real_app
