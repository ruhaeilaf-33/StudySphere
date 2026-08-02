from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response

from core.mixins import UserScopedQuerysetMixin
from core.permissions import IsOwner
from .models import Subject, StudySession
from .serializers import SubjectSerializer, StudySessionSerializer


class SubjectViewSet(UserScopedQuerysetMixin, viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]


class StudySessionViewSet(UserScopedQuerysetMixin, viewsets.ModelViewSet):
    queryset = StudySession.objects.select_related("subject").all()
    serializer_class = StudySessionSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]
    filterset_fields = ["subject", "status", "scheduled_date"]

    @action(detail=True, methods=["patch"])
    def complete(self, request, pk=None):
        session = self.get_object()
        session.status = "completed"
        session.save(update_fields=["status"])
        return Response(self.get_serializer(session).data)
