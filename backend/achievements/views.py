from rest_framework import viewsets, permissions

from core.mixins import UserScopedQuerysetMixin
from core.permissions import IsOwner
from .models import Achievement
from .serializers import AchievementSerializer


class AchievementViewSet(UserScopedQuerysetMixin, viewsets.ReadOnlyModelViewSet):
    """Read-only — achievements are unlocked server-side by services.py evaluators, not user-created."""

    queryset = Achievement.objects.all()
    serializer_class = AchievementSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]
