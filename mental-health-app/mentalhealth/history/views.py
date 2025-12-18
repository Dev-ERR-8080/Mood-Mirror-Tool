import json
from django.http import JsonResponse
from rest_framework import status, generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Avg, Count
from .models import TestHistory, TestResponse, MoodJournal
from .serializers import TestHistorySerializer, TestResponseSerializer, MoodJournalSerializer
from django.utils import timezone
from django.contrib.auth import get_user_model
from django.views.decorators.csrf import csrf_exempt
from accounts.decorator import firebase_login_required

User = get_user_model()

@csrf_exempt
@firebase_login_required
def save_test(request):
    if request.method != 'POST': # Add method check for security and clarity
        return JsonResponse({"error": "Method not allowed"}, status=405)
        
    try:
        body_unicode = request.body.decode('utf-8')
        received_data = json.loads(body_unicode)
    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON format"}, status=400)


    # # ... (Your existing logic for user and TestHistory creation)

    # # Handle anonymous users gracefully
    # user_id = received_data.get('user_id')
    # # mode = received_data.get('mode', 'anonymous')
    # user = User.objects.filter(id=user_id).first() if user_id else User.objects.filter(username="guest").first()

    # if not user:
    #     return JsonResponse({"error": "User not found or guest not configured"}, status=400) # <--- Use standard status code
    user = request.user
    
    # 🛑 FIX: Check if the user is the generic guest user
    if user.username == "guest" and not data.get("isAnonymous", False):
        # This handles the case where the user token is from a guest account.
        mode = 'anonymous'
    else:
        mode = 'authenticated'

    if not user.is_authenticated:
        # This should only happen if the decorator somehow failed, but safety check remains.
        return JsonResponse({"error": "Authentication required to save test."}, status=401)
    
    # Create TestHistory entry
    test = TestHistory.objects.create(
        user=user,
        test_id=received_data.get('test_id'),
        total_questions=len(received_data.get('responses', [])),
        total_score=received_data.get('total_score', 0),
        progress=100,
        mode=mode,
        completed=True,
        date_taken=timezone.now()
    )

    # Save responses
    for res in received_data.get('responses', []):
        TestResponse.objects.create(
            test=test,
            question_text=res.get('question_text'),
            selected_label=res.get('selected_label'),
            selected_value=res.get('selected_value')
        )

    # 🥳 Return success using JsonResponse
    return JsonResponse({"message": "Test saved successfully"}, status=201) # <--- Use standard status code
# ✅ Get user’s test history

# @csrf_exempt
# @firebase_login_required
# def get_queryset(self):
#     print("Fetching user test history")
#     return TestHistory.objects.filter(user=self.request.user)

@csrf_exempt
@firebase_login_required
def get_user_test_history(request):  
    user = request.user
    if not user.is_authenticated:
        return JsonResponse({"error": "User not authenticated"}, status=401)

    print(f"Fetching test history for user: {user.id}")
    
    history_queryset = TestHistory.objects.filter(user=user).order_by('-date_taken')
    
    # 3. Serialize the data
    serialized = TestHistorySerializer(history_queryset, many=True)

    return JsonResponse(serialized.data, safe=False, status=200)


@csrf_exempt
@firebase_login_required
def get_mood_journals(request):
    """
    Retrieves and serializes all mood journal entries for the authenticated user.
    """
    if request.method != 'GET':
        return JsonResponse({"error": "Method not allowed"}, status=405)

    user = request.user
    
    print(f"Fetching mood journal entries for user: {user.username}")

    queryset = MoodJournal.objects.filter(user=user).order_by('-date')

    serializer = MoodJournalSerializer(queryset, many=True)
    
    return JsonResponse(serializer.data, safe=False, status=200)


@csrf_exempt
@firebase_login_required
def create_mood_journal(request):
    """
    Parses JSON payload, validates data, and creates a new mood journal entry 
    linked to the authenticated user.
    """
    if request.method != 'POST':
        return JsonResponse({"error": "Method not allowed"}, status=405)

    try:
        data = json.loads(request.body.decode('utf-8'))
    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON format in request body"}, status=status.HTTP_400_BAD_REQUEST)

    serializer = MoodJournalSerializer(data=data)

    if serializer.is_valid():
        serializer.save(user=request.user)
        
        print("Mood journal entry created for user:", request.user.username)

        return JsonResponse(serializer.data, status=status.HTTP_201_CREATED)
    else:
        return JsonResponse(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



@csrf_exempt
@firebase_login_required
def get_admin_insights(request):
    
    if not request.user.is_authenticated or not request.user.is_staff:
        return JsonResponse({"error": "Permission denied. Admin access required."}, status=403)
        
    total_users = User.objects.count()
    total_tests = TestHistory.objects.count()
    total_anonymous_tests = TestHistory.objects.filter(mode="anonymous").count()
    
    avg_tests_per_user = (
        total_tests / total_users if total_users > 0 else 0
    )

    mood_data = list(
        MoodJournal.objects.values('mood')
        .annotate(count=Count('mood'))
        .order_by('-count')
    )

    avg_score_per_mode = list(
        TestHistory.objects.values('mode')
        .annotate(avg_score=Avg('total_score'))
    )

    return JsonResponse({
        "total_users": total_users,
        "total_tests": total_tests,
        "total_anonymous_tests": total_anonymous_tests,
        "avg_tests_per_user": round(avg_tests_per_user, 2),
        "mood_data": mood_data,
        "avg_score_per_mode": avg_score_per_mode,
    }, status=200)
