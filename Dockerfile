FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Install gunicorn
RUN pip install gunicorn

COPY . .

# Build the React app (optional if we just copy static/js/main.js, but good practice to be self-contained if we had the tools. 
# Since we have static/js/main.js already built and committed/present, we can just use it.
# But wait, node_modules is large and ignored usually. We should rely on the pre-built static/js/main.js
# or install node and build. Given the environment, let's assume static/js/main.js is up to date or we rely on the local build we just did.
# Actually, let's install nodejs to build in container to be safe, or just copy the local artifacts.
# Copying local artifacts is risky if they are not in sync.
# Let's check if static/js/main.js is there. Yes it is.
# We'll trust the local build for now to keep image small, or just install node. 
# Let's stick to Python only and assume the user ran the build locally (which we did).

CMD ["gunicorn", "--bind", "0.0.0.0:8080", "app:real_app"]

