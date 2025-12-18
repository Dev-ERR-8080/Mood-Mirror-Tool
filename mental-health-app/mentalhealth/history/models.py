from django.db import models
from django.conf import settings
from django.utils import timezone
from django.contrib.auth import get_user_model

User = get_user_model()

class TestHistory(models.Model):
    MODE_CHOICES = [
        ('anonymous', 'Anonymous'),
        ('logged_in', 'Logged In'),
    ]
    
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name="test_histories"
    )
    test_id = models.CharField(max_length=50, unique=True)
    date_taken = models.DateTimeField(default=timezone.now)
    total_questions = models.IntegerField(default=0)
    total_score = models.FloatField(default=0.0 ,null=True, blank=True)
    progress = models.FloatField(default=0.0)
    mode = models.CharField(max_length=15, choices=MODE_CHOICES, default='logged_in')
    duration = models.DurationField(null=True, blank=True)
    checkins = models.IntegerField(default=0)
    completed = models.BooleanField(default=False)

    def __str__(self):
        return f"Test {self.test_id} by {self.user.username or 'Guest'}"

    class Meta:
        ordering = ['-date_taken']


class TestResponse(models.Model):
    test = models.ForeignKey(
        TestHistory, 
        on_delete=models.CASCADE, 
        related_name="responses"
    )
    question_text = models.TextField()
    selected_label = models.CharField(max_length=255)  # e.g. "Several days"
    selected_value = models.IntegerField()             # e.g. 1, 2, 3
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.test.test_id} - {self.question_text[:50]}"


class MoodJournal(models.Model):
    MOOD_CHOICES = [
        ('happy', 'Happy'),
        ('neutral', 'Neutral'),
        ('sad', 'Sad'),
        ('stressed', 'Stressed'),
        ('motivated', 'Motivated'),
        ('calm', 'Calm'),
        ('anxious', 'Anxious'),
        ('angry', 'Angry'),
        
    ]
    
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name="mood_journals"
    )
    date = models.DateTimeField(default=timezone.now)
    mood = models.CharField(max_length=20, choices=MOOD_CHOICES)
    notes = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.user.username or 'Guest'} - {self.mood} ({self.date})"

    class Meta:
        ordering = ['-date']
