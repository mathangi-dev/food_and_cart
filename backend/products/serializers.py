from rest_framework import serializers
from categories.models import Category
from .models import Product, Restaurant


class RestaurantSerializer(serializers.ModelSerializer):
    display_image = serializers.SerializerMethodField()
    menu_count = serializers.SerializerMethodField()

    class Meta:
        model = Restaurant
        fields = [
            "id",
            "name",
            "slug",
            "cuisine",
            "description",
            "address",
            "phone",
            "rating",
            "delivery_time",
            "min_order",
            "delivery_fee",
            "accent_color",
            "image",
            "image_url",
            "display_image",
            "is_open",
            "is_featured",
            "menu_count",
            "created_at",
        ]
        read_only_fields = ["id", "slug", "display_image", "menu_count", "created_at"]

    def get_display_image(self, obj):
        if obj.image:
            request = self.context.get("request")
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return obj.image_url or ""

    def get_menu_count(self, obj):
        if hasattr(obj, "menu_count_annotated"):
            return obj.menu_count_annotated
        return obj.menu_items.filter(is_available=True).count()


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    category_slug = serializers.CharField(source="category.slug", read_only=True)
    category_color = serializers.CharField(source="category.color", read_only=True)
    restaurant_name = serializers.CharField(source="restaurant.name", read_only=True, default="")
    restaurant_slug = serializers.CharField(source="restaurant.slug", read_only=True, default="")
    restaurant_delivery_time = serializers.CharField(source="restaurant.delivery_time", read_only=True, default="")
    display_image = serializers.SerializerMethodField()
    effective_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    discount_percent = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "slug",
            "item_type",
            "category",
            "category_name",
            "category_slug",
            "category_color",
            "restaurant",
            "restaurant_name",
            "restaurant_slug",
            "restaurant_delivery_time",
            "description",
            "price",
            "discount_price",
            "effective_price",
            "discount_percent",
            "stock",
            "unit",
            "is_veg",
            "is_featured",
            "is_available",
            "rating",
            "prep_time",
            "image",
            "image_url",
            "display_image",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "slug",
            "display_image",
            "effective_price",
            "discount_percent",
            "created_at",
            "updated_at",
        ]

    def get_display_image(self, obj):
        if obj.image:
            request = self.context.get("request")
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return obj.image_url or ""

    def get_discount_percent(self, obj):
        if obj.discount_price is not None and obj.price > 0 and obj.discount_price < obj.price:
            pct = ((obj.price - obj.discount_price) / obj.price) * 100
            return int(round(pct))
        return 0

    def validate(self, attrs):
        item_type = attrs.get("item_type", getattr(self.instance, "item_type", "product"))
        restaurant = attrs.get("restaurant", getattr(self.instance, "restaurant", None))
        price = attrs.get("price", getattr(self.instance, "price", None))
        discount_price = attrs.get("discount_price", getattr(self.instance, "discount_price", None))

        if item_type == "food" and not restaurant:
            raise serializers.ValidationError(
                {"restaurant": "Please select a restaurant for menu items."}
            )
        if item_type == "product":
            attrs["restaurant"] = None
        if discount_price is not None and price is not None and discount_price >= price:
            raise serializers.ValidationError(
                {"discount_price": "Discount price must be less than regular price."}
            )
        return attrs
