from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response

from core.mixins import UserScopedQuerysetMixin
from core.permissions import IsOwner
from .models import Placement
from .serializers import PlacementSerializer


class PlacementViewSet(UserScopedQuerysetMixin, viewsets.ModelViewSet):
    queryset = Placement.objects.all()
    serializer_class = PlacementSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]
    filterset_fields = ["stage"]

    @action(detail=True, methods=["patch"])
    def stage(self, request, pk=None):
        placement = self.get_object()
        new_stage = request.data.get("stage")
        if new_stage not in dict(Placement.STAGE_CHOICES):
            return Response({"detail": "Invalid stage."}, status=400)
        placement.stage = new_stage
        placement.save(update_fields=["stage"])
        return Response(self.get_serializer(placement).data)
