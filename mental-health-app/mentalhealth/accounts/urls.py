from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register_external, name='register'),
    path('login/', views.user_login, name='login'),
    path('logout/', views.user_logout, name='logout'),
]
