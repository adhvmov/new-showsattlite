import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# ERPNext Configuration
ERPNEXT_URL = os.getenv("ERPNEXT_URL", "https://your-erpnext-instance.com")
ERPNEXT_API_KEY = os.getenv("ERPNEXT_API_KEY", "your-api-key")
ERPNEXT_API_SECRET = os.getenv("ERPNEXT_API_SECRET", "your-api-secret")

# Authentication variables stored in one place
AUTH_CONFIG = {
    "erpnext": {
        "url": ERPNEXT_URL,
        "api_key": ERPNEXT_API_KEY,
        "api_secret": ERPNEXT_API_SECRET
    }
}

# Server Configuration
DEBUG = os.getenv("DEBUG", "False").lower() in ("true", "1", "t")
HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", "8000"))

# CORS Configuration
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*").split(",")