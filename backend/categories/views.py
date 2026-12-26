from django.db.models import Count, Q
from rest_framework import permissions, viewsets
from .models import Category
from .serializers import CategorySerializer


class IsAdminOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_staff)


class CategoryViewSet(viewsets.ModelViewSet):
    serializer_class = CategorySerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):
        qs = Category.objects.annotate(
            item_count_annotated=Count("products", filter=Q(products__is_available=True))
        )
        cat_type = self.request.query_params.get("type")
        if cat_type in ("product", "food"):
            qs = qs.filter(category_type=cat_type)
        active_only = self.request.query_params.get("active")
        if active_only == "true" or (not (self.request.user and self.request.user.is_staff) and active_only != "false"):
            qs = qs.filter(is_active=True)
        return qs.order_by("category_type", "name")
