from django.conf import settings
from django.db import models


class Achievement(models.Model):
    TYPE_CHOICES = [
        ("streak_7", "7 Day Streak"),
        ("streak_30", "30 Day Streak"),
        ("dsa_50", "50 Problems Solved"),
        ("tasks_100", "100 Tasks Completed"),
        ("assignment_master", "Assignment Master"),
        ("placement_ready", "Placement Ready"),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="achievements")
    type = models.CharField(max_length=30, choices=TYPE_CHOICES)
    unlocked_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ["user", "type"]
        ordering = ["-unlocked_at"]
