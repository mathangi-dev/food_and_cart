from django.shortcuts import get_object_or_404
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from products.models import Product
from .models import Cart, CartItem
from .serializers import CartSerializer


def get_user_cart(user):
    cart, _ = Cart.objects.get_or_create(user=user)
    return cart


class CartView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        cart = get_user_cart(request.user)
        return Response(CartSerializer(cart, context={"request": request}).data)


class CartItemAddView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        product_id = request.data.get("product_id")
        try:
            quantity = int(request.data.get("quantity", 1))
        except (TypeError, ValueError):
            return Response({"detail": "Invalid quantity."}, status=status.HTTP_400_BAD_REQUEST)

        if quantity < 1:
            return Response({"detail": "Quantity must be at least 1."}, status=status.HTTP_400_BAD_REQUEST)

        product = get_object_or_404(Product, pk=product_id, is_available=True)
        if product.stock < 1:
            return Response({"detail": f"{product.name} is currently out of stock."}, status=status.HTTP_400_BAD_REQUEST)

        cart = get_user_cart(request.user)
        item, created = CartItem.objects.get_or_create(cart=cart, product=product, defaults={"quantity": 0})
        new_qty = min(item.quantity + quantity, product.stock)
        item.quantity = new_qty
        item.save()

        return Response(
            CartSerializer(cart, context={"request": request}).data,
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )


class CartItemDetailView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, item_id):
        cart = get_user_cart(request.user)
        item = get_object_or_404(CartItem, pk=item_id, cart=cart)
        try:
            quantity = int(request.data.get("quantity", item.quantity))
        except (TypeError, ValueError):
            return Response({"detail": "Invalid quantity."}, status=status.HTTP_400_BAD_REQUEST)

        if quantity <= 0:
            item.delete()
        else:
            if quantity > item.product.stock:
                return Response(
                    {"detail": f"Only {item.product.stock} available in stock."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            item.quantity = quantity
            item.save()

        return Response(CartSerializer(cart, context={"request": request}).data)

    def delete(self, request, item_id):
        cart = get_user_cart(request.user)
        item = get_object_or_404(CartItem, pk=item_id, cart=cart)
        item.delete()
        return Response(CartSerializer(cart, context={"request": request}).data)


class CartClearView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        cart = get_user_cart(request.user)
        cart.items.all().delete()
        return Response(CartSerializer(cart, context={"request": request}).data)


class CartSyncView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        items = request.data.get("items", [])
        if not isinstance(items, list):
            return Response({"detail": "Items must be a list."}, status=status.HTTP_400_BAD_REQUEST)
        cart = get_user_cart(request.user)
        for entry in items:
            product_id = entry.get("product_id")
            try:
                qty = int(entry.get("quantity", 1))
            except (TypeError, ValueError):
                continue
            if not product_id or qty < 1:
                continue
            product = Product.objects.filter(pk=product_id, is_available=True).first()
            if not product or product.stock < 1:
                continue
            item, _ = CartItem.objects.get_or_create(cart=cart, product=product, defaults={"quantity": 0})
            item.quantity = min(item.quantity + qty, product.stock)
            item.save()

        return Response(CartSerializer(cart, context={"request": request}).data)
