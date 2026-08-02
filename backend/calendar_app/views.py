from rest_framework import viewsets, permissions

from core.mixins import UserScopedQuerysetMixin
from core.permissions import IsOwner
from .models import Event
from .serializers import EventSerializer


class EventViewSet(UserScopedQuerysetMixin, viewsets.ModelViewSet):
    queryset = Event.objects.all()
    serializer_class = EventSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]

    def get_queryset(self):
        qs = super().get_queryset()
        month = self.request.query_params.get("month")
        year = self.request.query_params.get("year")
        if month and year:
            qs = qs.filter(date__month=month, date__year=year)
        return qs
