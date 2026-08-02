from django.db.models import Q
from rest_framework import viewsets, permissions

from core.mixins import UserScopedQuerysetMixin
from core.permissions import IsOwner
from .models import Note
from .serializers import NoteSerializer


class NoteViewSet(UserScopedQuerysetMixin, viewsets.ModelViewSet):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]
    filterset_fields = ["category", "is_favorite"]

    def get_queryset(self):
        qs = super().get_queryset()
        search = self.request.query_params.get("search")
        if search:
            qs = qs.filter(Q(title__icontains=search) | Q(category__icontains=search))
        return qs
