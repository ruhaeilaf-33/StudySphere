from rest_framework import serializers
from .models import Subject, StudySession


class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = ["id", "name", "color", "target_hours_per_week", "created_at"]
        read_only_fields = ["id", "created_at"]


class StudySessionSerializer(serializers.ModelSerializer):
    duration_minutes = serializers.ReadOnlyField()
    subject_name = serializers.ReadOnlyField(source="subject.name")

    class Meta:
        model = StudySession
        fields = [
            "id", "subject", "subject_name", "scheduled_date", "start_time",
            "end_time", "priority", "status", "duration_minutes", "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def validate_subject(self, subject):
        request = self.context["request"]
        if subject.user_id != request.user.id:
            raise serializers.ValidationError("You don't own this subject.")
        return subject
