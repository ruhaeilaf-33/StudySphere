from datetime import timedelta

from django.db.models import Count
from django.utils import timezone
from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response

from core.mixins import UserScopedQuerysetMixin
from core.permissions import IsOwner
from .models import DsaProgress
from .serializers import DsaProgressSerializer


class DsaProgressViewSet(UserScopedQuerysetMixin, viewsets.ModelViewSet):
    queryset = DsaProgress.objects.all()
    serializer_class = DsaProgressSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]
    filterset_fields = ["platform", "difficulty", "topic"]

    @action(detail=False, methods=["get"])
    def stats(self, request):
        qs = self.get_queryset()
        by_difficulty = qs.values("difficulty").annotate(count=Count("id"))

        # Coding streak: consecutive days (from today backwards) with >=1 problem solved.
        solved_dates = set(qs.values_list("solved_at__date", flat=True))
        streak, cursor = 0, timezone.now().date()
        while cursor in solved_dates:
            streak += 1
            cursor -= timedelta(days=1)

        return Response({
            "total_solved": qs.count(),
            "by_difficulty": {row["difficulty"]: row["count"] for row in by_difficulty},
            "current_streak": streak,
        })
