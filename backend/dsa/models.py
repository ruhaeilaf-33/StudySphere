from django.conf import settings
from django.db import models


class DsaProgress(models.Model):
    PLATFORM_CHOICES = [("leetcode", "LeetCode"), ("hackerrank", "HackerRank"), ("gfg", "GeeksforGeeks")]
    DIFFICULTY_CHOICES = [("easy", "Easy"), ("medium", "Medium"), ("hard", "Hard")]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="dsa_progress")
    platform = models.CharField(max_length=15, choices=PLATFORM_CHOICES)
    problem_title = models.CharField(max_length=200)
    difficulty = models.CharField(max_length=10, choices=DIFFICULTY_CHOICES)
    topic = models.CharField(max_length=100, blank=True)
    solved_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-solved_at"]
