"""
Analytics has no models of its own — it's a read-only aggregation layer
over Tasks, StudySessions, Assignments, and DsaProgress. Keeping this in
`services.py` (rather than fat views) keeps the score formula unit-testable
and reusable from e.g. a nightly achievements-evaluation job.
"""
from datetime import timedelta

from django.utils import timezone

from tasks.models import Task
from planner.models import StudySession
from assignments.models import Assignment
from dsa.models import DsaProgress

WEIGHTS = {
    "tasks": 0.30,
    "study_hours": 0.30,
    "assignments": 0.20,
    "dsa": 0.20,
}


def calculate_productivity_score(user, on_date=None):
    on_date = on_date or timezone.now().date()

    todays_tasks = Task.objects.filter(user=user, due_date=on_date)
    task_score = (
        100 * todays_tasks.filter(status="done").count() / todays_tasks.count()
        if todays_tasks.exists() else 0
    )

    todays_sessions = StudySession.objects.filter(user=user, scheduled_date=on_date, status="completed")
    total_minutes = sum(s.duration_minutes for s in todays_sessions)
    study_score = min(100, (total_minutes / 120) * 100)  # 2 hours = full marks

    due_assignments = Assignment.objects.filter(user=user, deadline__date__lte=on_date)
    assignment_score = (
        100 * due_assignments.filter(status="submitted").count() / due_assignments.count()
        if due_assignments.exists() else 100
    )

    dsa_today = DsaProgress.objects.filter(user=user, solved_at__date=on_date).count()
    dsa_score = min(100, dsa_today * 34)  # ~3 problems = full marks

    weighted = (
        task_score * WEIGHTS["tasks"]
        + study_score * WEIGHTS["study_hours"]
        + assignment_score * WEIGHTS["assignments"]
        + dsa_score * WEIGHTS["dsa"]
    )
    return round(weighted)


def weekly_breakdown(user):
    today = timezone.now().date()
    return [
        {"date": (today - timedelta(days=i)).isoformat(), "score": calculate_productivity_score(user, today - timedelta(days=i))}
        for i in range(6, -1, -1)
    ]
