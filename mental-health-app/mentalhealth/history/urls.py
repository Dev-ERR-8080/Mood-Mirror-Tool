from django.urls import path
from history import views

urlpatterns = [
    path('save-test/', views.save_test, name='save-test'),
    path('user-tests/', views.get_user_test_history, name='user-tests'),
    path('mood-journal/', views.get_mood_journals, name='mood-journal'),
    path('mood-journal/create/', views.create_mood_journal, name='create-mood-journal'),
    path('admin-insights/', views.get_admin_insights, name='admin-insights'),
]
