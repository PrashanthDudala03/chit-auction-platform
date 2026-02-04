FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD sh -c "echo '⏳ Waiting for PostgreSQL...' && \
    until python -c 'import psycopg2; psycopg2.connect(host=\"postgres\", database=\"auth_db\", user=\"chit_admin\", password=\"chit_secure_password_2024\")' 2>/dev/null; do \
        sleep 2; \
    done && \
    echo '✅ PostgreSQL ready!' && \
    echo '📦 Running migrations...' && \
    python manage.py makemigrations && \
    python manage.py migrate && \
    echo '🌱 Seeding database...' && \
    python manage.py seed_data || echo '⚠️ Seed failed, will create users manually' && \
    echo '🚀 Starting server...' && \
    python manage.py runserver 0.0.0.0:8000"
