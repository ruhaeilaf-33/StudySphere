class UserScopedQuerysetMixin:
    """
    Mixin for ModelViewSets that scopes both the queryset and object
    creation to the currently authenticated user. Prevents any
    cross-user data access without repeating filter logic per app.
    """

    def get_queryset(self):
        return self.queryset.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
