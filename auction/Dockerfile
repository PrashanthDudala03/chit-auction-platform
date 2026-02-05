FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD sh -c "until python -c 'import psycopg2; psycopg2.connect(host=\"postgres\", database=\"auction_db\", user=\"chit_admin\", password=\"chit_secure_password_2024\")' 2>/dev/null; do echo 'Waiting for postgres...'; sleep 2; done && python manage.py makemigrations && python manage.py migrate && python manage.py runserver 0.0.0.0:8000"
