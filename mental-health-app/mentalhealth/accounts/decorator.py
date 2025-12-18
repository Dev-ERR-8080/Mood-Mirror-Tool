from functools import wraps
from django.http import JsonResponse
from django.contrib.auth import get_user_model 
from django.db import IntegrityError 
from firebase_admin import auth
import logging 

logger = logging.getLogger("accounts.decorators")
User = get_user_model() 

def get_verified_user_data(request):
    """Verifies Firebase token and returns decoded data (UID, email)."""
    auth_header = request.headers.get("Authorization")
    
    if not auth_header or not auth_header.startswith("Bearer "):
        raise Exception("Authorization header missing or invalid format.")

    id_token = auth_header.split("Bearer ")[1]
    
    # --- FIREBASE TOKEN VERIFICATION ---
    decoded_token = auth.verify_id_token(id_token)
    
    return {
        'firebase_uid': decoded_token.get('uid'),
        'email': decoded_token.get('email'),
        'decoded_token': decoded_token
    }


def firebase_login_required(view_func):
    @wraps(view_func)
    def wrapper(request, *args, **kwargs):
        
        try:
            auth_header = request.headers.get("Authorization")
            
            if not auth_header or not auth_header.startswith("Bearer "):
                logger.warning("Auth header missing or invalid format.")
                return JsonResponse({"error": "Authorization header missing or invalid"}, status=401)

            id_token = auth_header.split("Bearer ")[1]
            
            decoded_token = auth.verify_id_token(id_token)
            firebase_uid = decoded_token.get('uid')
            
            
            try:
                
                django_user = User.objects.get(firebase_uid=firebase_uid)
                
            except User.DoesNotExist:
                
                logger.warning(f"User {firebase_uid} authenticated via Firebase but profile sync incomplete.")
                return JsonResponse(
                    {"error": "Profile setup incomplete. Please complete registration."}, 
                    status=403
                )
            
            request.user = django_user
            return view_func(request, *args, **kwargs)
            
        except Exception as e:
            logger.error(f"Authentication failed: {e}", exc_info=True)
            return JsonResponse({"error": f"Authentication failed: {e.__class__.__name__}"}, status=401)

    return wrapper