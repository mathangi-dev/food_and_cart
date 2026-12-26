from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import ProductViewSet, RestaurantViewSet

router = DefaultRouter()
router.register("restaurants", RestaurantViewSet, basename="restaurants")
router.register("products", ProductViewSet, basename="products")

urlpatterns = [
    path("", include(router.urls)),
]
