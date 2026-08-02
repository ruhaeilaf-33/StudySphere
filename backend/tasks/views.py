from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response

from core.mixins import UserScopedQuerysetMixin
from core.permissions import IsOwner
from .models import Task
from .serializers import TaskSerializer


class TaskViewSet(UserScopedQuerysetMixin, viewsets.ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]
    filterset_fields = ["status", "priority", "label"]

    @action(detail=True, methods=["patch"])
    def complete(self, request, pk=None):
        task = self.get_object()
        task.status = "done"
        task.progress = 100
        task.save(update_fields=["status", "progress"])
        return Response(self.get_serializer(task).data)
