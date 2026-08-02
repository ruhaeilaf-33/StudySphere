from django.conf import settings
from django.db import models


class Event(models.Model):
    TYPE_CHOICES = [("session", "Study Session"), ("assignment", "Assignment"), ("custom", "Custom")]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="events")
    title = models.CharField(max_length=200)
    type = models.CharField(max_length=15, choices=TYPE_CHOICES, default="custom")
    date = models.DateTimeField()
    linked_object_id = models.PositiveIntegerField(null=True, blank=True)

    class Meta:
        ordering = ["date"]
