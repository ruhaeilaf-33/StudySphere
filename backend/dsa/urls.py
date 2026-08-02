from rest_framework.routers import DefaultRouter
from .views import DsaProgressViewSet

router = DefaultRouter()
router.register("", DsaProgressViewSet, basename="dsa-progress")

urlpatterns = router.urls
