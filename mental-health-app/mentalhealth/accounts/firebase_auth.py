from functools import wraps
from sqlite3 import IntegrityError
from django.http import JsonResponse
from django.contrib.auth import get_user_model
from firebase_admin import auth
import logging
from django.db import models 

logger = logging.getLogger('yourapp.decorators') 
User = get_user_model() 

def firebase_login_required(view_func):
    @wraps(view_func)
    def wrapper(request, *args, **kwargs):
        try: 
            auth_header = request.headers.get("Authorization")
            
            if not auth_header or not auth_header.startswith("Bearer "):
                logger.warning("Authorization header missing or invalid format.")
                return JsonResponse({"error": "Authorization header missing or invalid"}, status=401)

            id_token = auth_header.split("Bearer ")[1] 
            decoded_token = auth.verify_id_token(id_token)
            firebase_uid = decoded_token.get('uid')
            
            try:
                django_user = User.objects.get(firebase_uid=firebase_uid)
            except User.DoesNotExist:
                logger.info(f"User with UID {firebase_uid} not found. Creating new user.")
                
                email = decoded_token.get('email')
                username = decoded_token.get('email') or firebase_uid 
                
                try:
                    django_user = User.objects.create(
                        username=username,
                        email=email,
                        firebase_uid=firebase_uid,
                        is_active=True,
                        password=User.objects.make_random_password() 
                    )
                    django_user.set_unusable_password() 
                    django_user.save()
                    
                except IntegrityError as create_error:
                    logger.error(f"User creation Integrity Error for UID {firebase_uid}: {create_error}")
                    return JsonResponse({"error": "A user with this email/username already exists."}, status=409)
                except Exception as create_error:
                    logger.error(f"Unknown User creation failed: {create_error}")
                    return JsonResponse({"error": "Internal error during user registration."}, status=500)
            
            request.user = django_user 
            
            return view_func(request, *args, **kwargs)
                
            request.user = django_user 
            return view_func(request, *args, **kwargs)
            
        except models.IntegrityError as db_error:
            logger.error(f"Database Integrity Error during user creation: {db_error}")
            return JsonResponse({"error": f"Internal error during user registration: {db_error}"}, status=401)

        except Exception as e:
            logger.error(f"Authentication failed in decorator (ID token: {id_token if 'id_token' in locals() else 'N/A'}): {e}")
            return JsonResponse({"error": f"Authentication failed: {e}"}, status=401)

    return wrapper