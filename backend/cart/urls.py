from django.urls import path
from .views import CartClearView, CartItemAddView, CartItemDetailView, CartSyncView, CartView

urlpatterns = [
    path("", CartView.as_view(), name="cart-detail"),
    path("items/", CartItemAddView.as_view(), name="cart-item-add"),
    path("items/<int:item_id>/", CartItemDetailView.as_view(), name="cart-item-detail"),
    path("clear/", CartClearView.as_view(), name="cart-clear"),
    path("sync/", CartSyncView.as_view(), name="cart-sync"),
]
