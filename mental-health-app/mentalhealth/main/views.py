from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from firebase_admin_auth import auth
from .utils import generate_questions, analyze_mood
from django.views.decorators.csrf import csrf_exempt
from accounts.decorator import firebase_login_required
import json
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.db import transaction
from accounts.decorator import firebase_login_required 
from history.models import TestHistory, TestResponse 
from .utils import analyze_mood, SCORE_MAP 
import logging

logger = logging.getLogger("main.views")

def home(request):
    return render(request, "home.html")


@firebase_login_required
def get_questions(request):
    if request.method == "GET":
        questions = generate_questions(request)
        return JsonResponse({"questions": questions}, safe=False)
    return JsonResponse({"error": "Invalid request method"}, status=400)


User = get_user_model()

@csrf_exempt
@firebase_login_required
@transaction.atomic 
def analyze_responses(request):
    if request.method != "POST":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    try:
        body_unicode = request.body.decode('utf-8')
        data = json.loads(body_unicode)
        
        responses_map = data.get("responses", {}) 
        is_anonymous = data.get("isAnonymous", False)
        
        if not responses_map:
            return JsonResponse({"error": "Responses not provided"}, status=400)

     
        analysis_data = analyze_mood(responses_map, total_score=sum(SCORE_MAP.get(ans, 0) for ans in responses_map.values()))
        
        logger.info(f"Analysis Data: {analysis_data}")
        total_score = analysis_data.get("score", 0) 
        if not isinstance(total_score, int) and not isinstance(total_score, float):
             total_score = 0
        
        user = None
        if request.user.is_authenticated:
            user = request.user
            mode = 'authenticated'
        
        
        if not user:
             return JsonResponse({"error": "Cannot save assessment: User access denied."}, status=401)


        
        test = TestHistory.objects.create(
            user=user,
            test_id=f"ASSESSMENT_{user.id}_{timezone.now().timestamp()}",
            total_questions=len(responses_map),
            total_score=total_score, 
            progress=100,
            mode=mode,
            completed=True,
            date_taken=timezone.now()
        )

        for question, answer_label in responses_map.items():
            TestResponse.objects.create(
                test=test,
                question_text=question,
                selected_label=answer_label,
                selected_value=SCORE_MAP.get(answer_label, 0) 
            )

        return JsonResponse(analysis_data, status=200)

    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid JSON format in request body."}, status=400)
    except Exception as e:
        print(f"FATAL ERROR during analysis: {e}")
        return JsonResponse({"error": f"Failed to finalize analysis: {e.__class__.__name__} - {str(e)}"}, status=500)