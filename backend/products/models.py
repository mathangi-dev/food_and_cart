from decimal import Decimal
from django.db import models
from django.utils.text import slugify
from categories.models import Category


class Restaurant(models.Model):
    name = models.CharField(max_length=160)
    slug = models.SlugField(max_length=180, unique=True, blank=True)
    cuisine = models.CharField(max_length=120, help_text="e.g., Italian & Wood-Fired")
    description = models.TextField(blank=True, default="")
    address = models.CharField(max_length=255, blank=True, default="")
    phone = models.CharField(max_length=30, blank=True, default="")
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=Decimal("4.5"))
    delivery_time = models.CharField(max_length=40, default="25-35 min")
    min_order = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal("199.00"))
    delivery_fee = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal("29.00"))
    accent_color = models.CharField(max_length=20, blank=True, default="#FF5A36")
    image = models.ImageField(upload_to="restaurants/", blank=True, null=True)
    image_url = models.CharField(max_length=500, blank=True, default="")
    is_open = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-is_featured", "-rating", "name"]

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.name) or "restaurant"
            slug = base_slug
            counter = 1
            while Restaurant.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Product(models.Model):
    ITEM_TYPES = [
        ("product", "Store Product"),
        ("food", "Restaurant Menu Item"),
    ]

    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    item_type = models.CharField(max_length=20, choices=ITEM_TYPES, default="product")
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name="products")
    restaurant = models.ForeignKey(
        Restaurant,
        on_delete=models.CASCADE,
        related_name="menu_items",
        blank=True,
        null=True,
    )
    description = models.TextField(blank=True, default="")
    price = models.DecimalField(max_digits=10, decimal_places=2)
    discount_price = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    stock = models.PositiveIntegerField(default=50)
    unit = models.CharField(max_length=50, blank=True, default="1 unit")
    is_veg = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    is_available = models.BooleanField(default=True)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=Decimal("4.6"))
    prep_time = models.CharField(max_length=40, blank=True, default="15-20 min")
    image = models.ImageField(upload_to="products/", blank=True, null=True)
    image_url = models.CharField(max_length=500, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-is_featured", "-created_at"]

    @property
    def effective_price(self):
        if self.discount_price is not None and self.discount_price < self.price:
            return self.discount_price
        return self.price

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.name) or "item"
            slug = base_slug
            counter = 1
            while Product.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} ({self.item_type})"
