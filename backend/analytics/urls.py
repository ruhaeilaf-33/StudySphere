from django.urls import path
from .views import ProductivityScoreView, WeeklyAnalyticsView, OverviewView

urlpatterns = [
    path("productivity-score/", ProductivityScoreView.as_view(), name="analytics-score"),
    path("weekly/", WeeklyAnalyticsView.as_view(), name="analytics-weekly"),
    path("overview/", OverviewView.as_view(), name="analytics-overview"),
]
