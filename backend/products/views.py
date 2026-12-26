from django.db.models import Count, Q
from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Product, Restaurant
from .serializers import ProductSerializer, RestaurantSerializer


class IsAdminOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_staff)


class RestaurantViewSet(viewsets.ModelViewSet):
    serializer_class = RestaurantSerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):
        qs = Restaurant.objects.annotate(
            menu_count_annotated=Count("menu_items", filter=Q(menu_items__is_available=True))
        )
        search = self.request.query_params.get("search", "").strip()
        if search:
            qs = qs.filter(
                Q(name__icontains=search)
                | Q(cuisine__icontains=search)
                | Q(description__icontains=search)
            )
        featured = self.request.query_params.get("featured")
        if featured == "true":
            qs = qs.filter(is_featured=True)
        return qs.order_by("-is_featured", "-rating", "name")

    @action(detail=True, methods=["get"])
    def menu(self, request, pk=None):
        restaurant = self.get_object()
        items = restaurant.menu_items.select_related("category", "restaurant").filter(is_available=True)
        veg_only = request.query_params.get("veg")
        if veg_only == "true":
            items = items.filter(is_veg=True)
        search = request.query_params.get("search", "").strip()
        if search:
            items = items.filter(Q(name__icontains=search) | Q(description__icontains=search))
        return Response({
            "restaurant": RestaurantSerializer(restaurant, context={"request": request}).data,
            "items": ProductSerializer(items, many=True, context={"request": request}).data,
        })


class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):
        qs = Product.objects.select_related("category", "restaurant")

        params = self.request.query_params
        item_type = params.get("type")
        if item_type in ("product", "food"):
            qs = qs.filter(item_type=item_type)

        category = params.get("category")
        if category:
            if category.isdigit():
                qs = qs.filter(category_id=int(category))
            else:
                qs = qs.filter(category__slug=category)

        restaurant = params.get("restaurant")
        if restaurant:
            if restaurant.isdigit():
                qs = qs.filter(restaurant_id=int(restaurant))
            else:
                qs = qs.filter(restaurant__slug=restaurant)

        veg = params.get("veg")
        if veg == "true":
            qs = qs.filter(is_veg=True)
        elif veg == "false":
            qs = qs.filter(is_veg=False)

        featured = params.get("featured")
        if featured == "true":
            qs = qs.filter(is_featured=True)

        include_unavailable = params.get("include_unavailable")
        if not (self.request.user and self.request.user.is_staff and include_unavailable == "true"):
            qs = qs.filter(is_available=True)

        search = params.get("search", "").strip()
        if search:
            qs = qs.filter(
                Q(name__icontains=search)
                | Q(description__icontains=search)
                | Q(category__name__icontains=search)
                | Q(restaurant__name__icontains=search)
            )

        sort = params.get("sort", "featured")
        if sort == "price_asc":
            qs = qs.order_by("price", "name")
        elif sort == "price_desc":
            qs = qs.order_by("-price", "name")
        elif sort == "rating":
            qs = qs.order_by("-rating", "-created_at")
        elif sort == "newest":
            qs = qs.order_by("-created_at")
        else:
            qs = qs.order_by("-is_featured", "-rating", "-created_at")

        return qs
