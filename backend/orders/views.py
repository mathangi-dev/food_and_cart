from decimal import Decimal
from django.contrib.auth.models import User
from django.db import transaction
from django.db.models import Count, Sum
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView

from cart.models import Cart
from cart.serializers import FREE_DELIVERY_THRESHOLD, STANDARD_DELIVERY_FEE, TAX_RATE
from categories.models import Category
from products.models import Product, Restaurant
from .models import Order, OrderItem
from .serializers import CreateOrderSerializer, OrderSerializer


class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = Order.objects.select_related("user").prefetch_related("items")
        scope = self.request.query_params.get("scope")
        if self.request.user.is_staff and (scope == "admin" or self.action in ("partial_update", "update", "destroy", "retrieve")):
            status_filter = self.request.query_params.get("status")
            if status_filter:
                qs = qs.filter(status=status_filter)
            return qs
        return qs.filter(user=self.request.user)

    @transaction.atomic
    def create(self, request, *args, **kwargs):
        form_serializer = CreateOrderSerializer(data=request.data)
        form_serializer.is_valid(raise_exception=True)
        data = form_serializer.validated_data

        cart = Cart.objects.filter(user=request.user).first()
        if not cart or not cart.items.exists():
            return Response(
                {"detail": "Your cart is empty. Add items before placing an order."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        cart_items = list(cart.items.select_related("product", "product__restaurant").all())
        for ci in cart_items:
            if not ci.product.is_available:
                return Response(
                    {"detail": f"{ci.product.name} is no longer available."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            if ci.quantity > ci.product.stock:
                return Response(
                    {"detail": f"Only {ci.product.stock} left for {ci.product.name}."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

        subtotal = sum((ci.line_total for ci in cart_items), Decimal("0.00"))
        if data["payment_method"] == "PICKUP" or subtotal >= FREE_DELIVERY_THRESHOLD:
            delivery_fee = Decimal("0.00")
        else:
            delivery_fee = STANDARD_DELIVERY_FEE
        tax = (subtotal * TAX_RATE).quantize(Decimal("0.01"))
        total = subtotal + delivery_fee + tax

        order = Order.objects.create(
            user=request.user,
            full_name=data["full_name"].strip(),
            phone=data["phone"].strip(),
            address=data["address"].strip(),
            city=data.get("city", "").strip(),
            pincode=data.get("pincode", "").strip(),
            notes=data.get("notes", "").strip(),
            payment_method=data["payment_method"],
            status="pending",
            subtotal=subtotal,
            delivery_fee=delivery_fee,
            tax=tax,
            total=total,
        )

        for ci in cart_items:
            product = ci.product
            image_url = ""
            if product.image:
                image_url = request.build_absolute_uri(product.image.url)
            else:
                image_url = product.image_url or ""

            OrderItem.objects.create(
                order=order,
                product=product,
                product_name=product.name,
                item_type=product.item_type,
                restaurant_name=product.restaurant.name if product.restaurant else "",
                image_url=image_url,
                unit_price=product.effective_price,
                quantity=ci.quantity,
                line_total=ci.line_total,
            )
            product.stock = max(0, product.stock - ci.quantity)
            product.save(update_fields=["stock"])

        # Clear cart after placing order
        cart.items.all().delete()

        # Save user's delivery details if profile is empty
        if hasattr(request.user, "profile"):
            profile = request.user.profile
            updated = False
            if not profile.phone and data["phone"]:
                profile.phone = data["phone"].strip()
                updated = True
            if not profile.address and data["address"]:
                profile.address = data["address"].strip()
                updated = True
            if not profile.city and data.get("city"):
                profile.city = data["city"].strip()
                updated = True
            if not profile.pincode and data.get("pincode"):
                profile.pincode = data["pincode"].strip()
                updated = True
            if updated:
                profile.save()

        return Response(
            OrderSerializer(order, context={"request": request}).data,
            status=status.HTTP_201_CREATED,
        )

    def partial_update(self, request, *args, **kwargs):
        if not request.user.is_staff:
            return Response({"detail": "Admin access required."}, status=status.HTTP_403_FORBIDDEN)
        order = self.get_object()
        new_status = request.data.get("status")
        valid_statuses = {c[0] for c in Order.STATUS_CHOICES}
        if new_status:
            if new_status not in valid_statuses:
                return Response({"detail": "Invalid order status."}, status=status.HTTP_400_BAD_REQUEST)
            order.status = new_status
            order.save(update_fields=["status", "updated_at"])
        return Response(OrderSerializer(order, context={"request": request}).data)

    def update(self, request, *args, **kwargs):
        return self.partial_update(request, *args, **kwargs)

    def destroy(self, request, *args, **kwargs):
        if not request.user.is_staff:
            return Response({"detail": "Admin access required."}, status=status.HTTP_403_FORBIDDEN)
        return super().destroy(request, *args, **kwargs)

    @action(detail=True, methods=["post"])
    def cancel(self, request, pk=None):
        order = self.get_object()
        if order.user != request.user and not request.user.is_staff:
            return Response({"detail": "Not authorized."}, status=status.HTTP_403_FORBIDDEN)
        if order.status not in ("pending", "confirmed"):
            return Response(
                {"detail": "Only pending or confirmed orders can be cancelled."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        order.status = "cancelled"
        order.save(update_fields=["status", "updated_at"])
        # Restore stock
        for item in order.items.select_related("product").all():
            if item.product:
                item.product.stock += item.quantity
                item.product.save(update_fields=["stock"])
        return Response(OrderSerializer(order, context={"request": request}).data)


class AdminStatsView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        orders = Order.objects.all()
        non_cancelled = orders.exclude(status="cancelled")
        total_revenue = non_cancelled.aggregate(total=Sum("total"))["total"] or Decimal("0.00")

        status_counts_raw = orders.values("status").annotate(count=Count("id"))
        status_breakdown = {row["status"]: row["count"] for row in status_counts_raw}

        recent_orders = OrderSerializer(
            orders.select_related("user").prefetch_related("items")[:6],
            many=True,
            context={"request": request},
        ).data

        low_stock_products = list(
            Product.objects.filter(stock__lte=10, is_available=True)
            .values("id", "name", "stock", "item_type")[:5]
        )

        return Response({
            "total_revenue": f"{total_revenue:.2f}",
            "total_orders": orders.count(),
            "pending_orders": orders.filter(status="pending").count(),
            "delivered_orders": orders.filter(status="delivered").count(),
            "total_products": Product.objects.filter(item_type="product").count(),
            "total_menu_items": Product.objects.filter(item_type="food").count(),
            "total_restaurants": Restaurant.objects.count(),
            "total_categories": Category.objects.count(),
            "total_users": User.objects.count(),
            "status_breakdown": status_breakdown,
            "low_stock_products": low_stock_products,
            "recent_orders": recent_orders,
        })
