from decimal import Decimal
from rest_framework import serializers
from products.serializers import ProductSerializer
from .models import Cart, CartItem

FREE_DELIVERY_THRESHOLD = Decimal("499.00")
STANDARD_DELIVERY_FEE = Decimal("39.00")
TAX_RATE = Decimal("0.05")  # 5% GST estimate


class CartItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    line_total = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)

    class Meta:
        model = CartItem
        fields = ["id", "product", "quantity", "line_total", "added_at"]


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    subtotal = serializers.SerializerMethodField()
    delivery_fee = serializers.SerializerMethodField()
    tax = serializers.SerializerMethodField()
    total = serializers.SerializerMethodField()
    item_count = serializers.SerializerMethodField()
    free_delivery_threshold = serializers.SerializerMethodField()

    class Meta:
        model = Cart
        fields = [
            "id",
            "items",
            "item_count",
            "subtotal",
            "delivery_fee",
            "tax",
            "total",
            "free_delivery_threshold",
            "updated_at",
        ]

    def _compute_subtotal(self, obj):
        return sum((item.line_total for item in obj.items.all()), Decimal("0.00"))

    def get_item_count(self, obj):
        return sum(item.quantity for item in obj.items.all())

    def get_subtotal(self, obj):
        return f"{self._compute_subtotal(obj):.2f}"

    def get_delivery_fee(self, obj):
        sub = self._compute_subtotal(obj)
        if sub == 0 or sub >= FREE_DELIVERY_THRESHOLD:
            return "0.00"
        return f"{STANDARD_DELIVERY_FEE:.2f}"

    def get_tax(self, obj):
        sub = self._compute_subtotal(obj)
        return f"{(sub * TAX_RATE).quantize(Decimal('0.01')):.2f}"

    def get_total(self, obj):
        sub = self._compute_subtotal(obj)
        if sub == 0:
            return "0.00"
        fee = Decimal("0.00") if sub >= FREE_DELIVERY_THRESHOLD else STANDARD_DELIVERY_FEE
        tax = (sub * TAX_RATE).quantize(Decimal("0.01"))
        return f"{(sub + fee + tax):.2f}"

    def get_free_delivery_threshold(self, obj):
        return f"{FREE_DELIVERY_THRESHOLD:.2f}"
