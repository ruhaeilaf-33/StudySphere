from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import permissions

from . import services


class ProductivityScoreView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response({"score": services.calculate_productivity_score(request.user)})


class WeeklyAnalyticsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response({"days": services.weekly_breakdown(request.user)})


class OverviewView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        from tasks.models import Task
        from dsa.models import DsaProgress
        from assignments.models import Assignment

        user = request.user
        return Response({
            "tasks_completed": Task.objects.filter(user=user, status="done").count(),
            "tasks_total": Task.objects.filter(user=user).count(),
            "dsa_solved": DsaProgress.objects.filter(user=user).count(),
            "assignments_pending": Assignment.objects.filter(user=user, status="pending").count(),
        })
