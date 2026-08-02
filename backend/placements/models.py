from django.conf import settings
from django.db import models


class Placement(models.Model):
    STAGE_CHOICES = [
        ("applied", "Applied"),
        ("oa", "OA Completed"),
        ("interview_1", "Interview Round 1"),
        ("interview_2", "Interview Round 2"),
        ("hr", "HR Round"),
        ("offer", "Offer"),
        ("rejected", "Rejected"),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="placements")
    company_name = models.CharField(max_length=150)
    role = models.CharField(max_length=150)
    package = models.CharField(max_length=50, blank=True)
    stage = models.CharField(max_length=15, choices=STAGE_CHOICES, default="applied")
    notes = models.TextField(blank=True)
    applied_date = models.DateField(auto_now_add=True)

    class Meta:
        ordering = ["-applied_date"]
