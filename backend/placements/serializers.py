from rest_framework import serializers
from .models import Placement


class PlacementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Placement
        fields = ["id", "company_name", "role", "package", "stage", "notes", "applied_date"]
        read_only_fields = ["id", "applied_date"]
