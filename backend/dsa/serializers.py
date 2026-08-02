from rest_framework import serializers
from .models import DsaProgress


class DsaProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = DsaProgress
        fields = ["id", "platform", "problem_title", "difficulty", "topic", "solved_at"]
        read_only_fields = ["id", "solved_at"]
