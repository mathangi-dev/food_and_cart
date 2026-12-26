from rest_framework import serializers
from .models import Category


class CategorySerializer(serializers.ModelSerializer):
    display_image = serializers.SerializerMethodField()
    item_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = [
            "id",
            "name",
            "slug",
            "category_type",
            "description",
            "icon",
            "color",
            "image",
            "image_url",
            "display_image",
            "is_active",
            "item_count",
            "created_at",
        ]
        read_only_fields = ["id", "slug", "display_image", "item_count", "created_at"]

    def get_display_image(self, obj):
        if obj.image:
            request = self.context.get("request")
            return request.build_absolute_uri(obj.image.url) if request else obj.image.url
        return obj.image_url or ""

    def get_item_count(self, obj):
        if hasattr(obj, "item_count_annotated"):
            return obj.item_count_annotated
        return obj.products.filter(is_available=True).count()
