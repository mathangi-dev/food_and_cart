from django.db import models
from django.utils.text import slugify


class Category(models.Model):
    CATEGORY_TYPES = [
        ("product", "Product"),
        ("food", "Restaurant Food"),
    ]

    name = models.CharField(max_length=120, unique=True)
    slug = models.SlugField(max_length=140, unique=True, blank=True)
    category_type = models.CharField(max_length=20, choices=CATEGORY_TYPES, default="product")
    description = models.TextField(blank=True, default="")
    icon = models.CharField(max_length=40, blank=True, default="shopping-bag")
    color = models.CharField(max_length=20, blank=True, default="#FF5A36")
    image = models.ImageField(upload_to="categories/", blank=True, null=True)
    image_url = models.CharField(max_length=500, blank=True, default="")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = "Categories"
        ordering = ["category_type", "name"]

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.name) or "category"
            slug = base_slug
            counter = 1
            while Category.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} ({self.category_type})"
