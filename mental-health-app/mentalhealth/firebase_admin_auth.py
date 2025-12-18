import os
import firebase_admin
from firebase_admin import credentials, auth
import logging

logger = logging.getLogger(__name__)

def initialize_firebase_admin():
    """Initializes the Firebase Admin SDK."""
    key_path = '/app/firebase-admin-key.json'  # for Docker

    if not os.path.exists(key_path):
        # fallback for local development
        key_path = os.getenv("FIREBASE_CREDENTIALS_PATH", "firebase-admin-key.json")

    if os.path.exists(key_path) and not firebase_admin._apps:
        try:
            cred = credentials.Certificate(key_path)
            firebase_admin.initialize_app(cred)
            logger.info("✅ Firebase Admin SDK initialized.")
        except Exception as e:
            logger.error(f"❌ Failed to initialize Firebase Admin SDK: {e}")
    elif firebase_admin._apps:
        logger.info("ℹ️ Firebase Admin SDK already initialized.")
    else:
        logger.warning(f"⚠️ Firebase Admin Service Account key not found at {key_path}")


def verify_firebase_token(id_token):
    """Verifies a Firebase ID token and returns user info."""
    try:
        initialize_firebase_admin()
        decoded_token = auth.verify_id_token(id_token)
        return decoded_token  # contains uid, email, etc.
    except Exception as e:
        logger.error(f"❌ Token verification failed: {e}")
        return None
