from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/", include("authentication.urls")),
    path("api/users/", include("users.urls")),
    path("api/subjects/", include("planner.subject_urls")),
    path("api/study-sessions/", include("planner.session_urls")),
    path("api/tasks/", include("tasks.urls")),
    path("api/assignments/", include("assignments.urls")),
    path("api/notes/", include("notes.urls")),
    path("api/events/", include("calendar_app.urls")),
    path("api/placements/", include("placements.urls")),
    path("api/dsa/", include("dsa.urls")),
    path("api/analytics/", include("analytics.urls")),
    path("api/achievements/", include("achievements.urls")),
]
