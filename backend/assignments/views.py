from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response

from core.mixins import UserScopedQuerysetMixin
from core.permissions import IsOwner
from .models import Assignment
from .serializers import AssignmentSerializer


class AssignmentViewSet(UserScopedQuerysetMixin, viewsets.ModelViewSet):
    queryset = Assignment.objects.select_related("subject").all()
    serializer_class = AssignmentSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]
    filterset_fields = ["status", "subject"]

    @action(detail=True, methods=["patch"], url_path="status")
    def set_status(self, request, pk=None):
        assignment = self.get_object()
        new_status = request.data.get("status")
        if new_status not in dict(Assignment.STATUS_CHOICES):
            return Response({"detail": "Invalid status."}, status=400)
        assignment.status = new_status
        assignment.save(update_fields=["status"])
        return Response(self.get_serializer(assignment).data)
