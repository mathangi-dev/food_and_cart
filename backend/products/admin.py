from django.contrib import admin
from .models import Product, Restaurant


@admin.register(Restaurant)
class RestaurantAdmin(admin.ModelAdmin):
    list_display = ("name", "cuisine", "rating", "delivery_time", "is_open", "is_featured")
    list_filter = ("is_open", "is_featured", "cuisine")
    search_fields = ("name", "cuisine", "address")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "item_type", "category", "restaurant", "price", "discount_price", "stock", "is_veg", "is_available")
    list_filter = ("item_type", "category", "restaurant", "is_veg", "is_featured", "is_available")
    search_fields = ("name", "description")
    prepopulated_fields = {"slug": ("name",)}
