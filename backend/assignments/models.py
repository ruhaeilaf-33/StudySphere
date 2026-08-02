from django.conf import settings
from django.db import models

from planner.models import Subject


class Assignment(models.Model):
    STATUS_CHOICES = [("pending", "Pending"), ("submitted", "Submitted"), ("late", "Late")]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="assignments")
    subject = models.ForeignKey(Subject, on_delete=models.SET_NULL, null=True, related_name="assignments")
    title = models.CharField(max_length=200)
    deadline = models.DateTimeField()
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default="pending")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["deadline"]
