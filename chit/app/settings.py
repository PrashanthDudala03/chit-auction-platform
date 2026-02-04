import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = os.environ.get(
    "DJANGO_SECRET_KEY",
    "dev-secret-key-change-in-production"
)

DEBUG = True

ALLOWED_HOSTS = ["*"]

# --------------------
# Applications
# --------------------
INSTALLED_APPS = [
    "django.contrib.contenttypes",
    "django.contrib.auth",

    "rest_framework",
    "rest_framework_simplejwt",
    "corsheaders",

    "app",
]

# --------------------
# Middleware
# --------------------
MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.common.CommonMiddleware",
]

# --------------------
# URLs / WSGI
# --------------------
ROOT_URLCONF = "app.urls"
WSGI_APPLICATION = "app.wsgi.application"

# --------------------
# Database
# --------------------
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": os.environ.get("DB_NAME", "chit_db"),
        "USER": os.environ.get("DB_USER", "chit_admin"),
        "PASSWORD": os.environ.get("DB_PASSWORD", "chit_secure_password_2024"),
        "HOST": os.environ.get("DB_HOST", "postgres"),
        "PORT": os.environ.get("DB_PORT", "5432"),
    }
}

# --------------------
# Django REST Framework
# --------------------
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "app.authentication.MicroserviceJWTAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.IsAuthenticated",
    ],
}

# --------------------
# CORS
# --------------------
CORS_ALLOW_ALL_ORIGINS = True
CORS_ALLOW_CREDENTIALS = True

# --------------------
# Defaults
# --------------------
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
