from django.urls import path
from main import views

urlpatterns = [
    path('', views.home, name="home"),
    path("get-questions/", views.get_questions),
    path("analyze/", views.analyze_responses),
]