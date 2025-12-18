import json
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.forms import AuthenticationForm
from django.contrib.auth import get_user_model
from django.http import JsonResponse
from django.shortcuts import render, redirect
from django.contrib import messages
from .forms import CustomUserCreationForm
from accounts.decorator import firebase_login_required, get_verified_user_data
from django.views.decorators.csrf import csrf_exempt

# def register(request):
#     if request.method == "POST":
#         form = CustomUserCreationForm(request.POST)
#         if form.is_valid():
#             form.save()
#             messages.success(request, "Registration successful. Please log in.")
#             return redirect('login')
#     else:
#         form = CustomUserCreationForm()
#     return render(request, "accounts/register.html", {"form": form})
User = get_user_model()

@csrf_exempt
def register_external(request):
 
    if request.method != 'POST':
        return JsonResponse({"error": "Method not allowed for sync."}, status=405)
        
    try:
        verified_data = get_verified_user_data(request)
        firebase_uid = verified_data['firebase_uid']
        email = verified_data['email']
        data = json.loads(request.body.decode('utf-8'))
        
        
        firebase_uid = data.get('firebase_uid')
        if not firebase_uid:
             return JsonResponse({"error": "Firebase UID required for sync."}, status=400)
             
        
        user, created = User.objects.get_or_create(
            firebase_uid=firebase_uid,
            defaults={
                'username': data.get('username') or firebase_uid,
                'email': data.get('email', ''),
            }
        )
        
        user.occupation = data.get('occupation', user.occupation)
        user.phone = data.get('phone', user.phone)
        user.first_name = data.get('firstName', user.first_name)
        user.last_name = data.get('lastName', user.last_name)
        
        if created:
            user.set_unusable_password()
            print(f"Created new user: {user.username}")
        
        user.save()
        
        return JsonResponse({"message": "User profile synced successfully", "user_id": user.id}, status=200)

    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON format in request body"}, status=400)
    except Exception as e:
        print(f"FATAL ERROR during profile sync: {e}")
        return JsonResponse({"error": "Internal server error during profile sync."}, status=500)
    
def user_login(request):
    if request.method == "POST":
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            user = form.get_user()
            print(f"Logging in user: {user.username}")  # Debug statement
            login(request, user)
            return redirect('dashboard')
        else:
            form.errors.pop('__all__', None)
            messages.error(request, "Invalid login credentials.")  # Your custom message
    else:
        form = AuthenticationForm()
    return render(request, "accounts/login.html", {"form": form})


def user_logout(request):
    logout(request)
    return redirect('home')


