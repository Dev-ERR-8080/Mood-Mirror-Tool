from rest_framework import serializers
from .models import TestHistory, TestResponse, MoodJournal

class TestResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = TestResponse
        fields = ['id', 'question_text', 'selected_label', 'selected_value', 'created_at']

class TestHistorySerializer(serializers.ModelSerializer):
    responses = TestResponseSerializer(many=True, read_only=True)
    user_name = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = TestHistory
        fields = [
            'id', 'test_id', 'user_name', 'date_taken', 'total_questions', 
            'total_score', 'progress', 'mode', 'duration', 'checkins', 
            'completed', 'responses'
        ]

class MoodJournalSerializer(serializers.ModelSerializer):
    class Meta:
        model = MoodJournal
        fields = ['id', 'date', 'mood', 'notes']
