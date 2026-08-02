from rest_framework import serializers
from .models import Assignment


class AssignmentSerializer(serializers.ModelSerializer):
    subject_name = serializers.ReadOnlyField(source="subject.name")

    class Meta:
        model = Assignment
        fields = ["id", "subject", "subject_name", "title", "deadline", "status", "created_at"]
        read_only_fields = ["id", "created_at"]
