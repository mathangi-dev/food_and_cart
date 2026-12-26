from decimal import Decimal
from django.contrib.auth.models import User
from django.core.management.base import BaseCommand
from django.db import transaction

from accounts.models import UserProfile
from categories.models import Category
from orders.models import Order, OrderItem
from products.models import Product, Restaurant


class Command(BaseCommand):
    help = "Seed database with vibrant sample categories, restaurants, products, menus, users, and orders."

    @transaction.atomic
    def handle(self, *args, **options):
        # 1. Users
        admin_user, created = User.objects.get_or_create(
            username="admin",
            defaults={
                "email": "admin@zestcart.com",
                "first_name": "Zest",
                "last_name": "Admin",
                "is_staff": True,
                "is_superuser": True,
            },
        )
        if created:
            admin_user.set_password("admin123")
            admin_user.save()
        UserProfile.objects.get_or_create(
            user=admin_user,
            defaults={
                "phone": "9876543210",
                "address": "101 Market Hub, Indiranagar",
                "city": "Bengaluru",
                "pincode": "560038",
            },
        )

        demo_user, created = User.objects.get_or_create(
            username="demo",
            defaults={
                "email": "demo@zestcart.com",
                "first_name": "Aarav",
                "last_name": "Sharma",
            },
        )
        if created:
            demo_user.set_password("demo123")
            demo_user.save()
        UserProfile.objects.get_or_create(
            user=demo_user,
            defaults={
                "phone": "9123456789",
                "address": "42 Sunset Residency, 12th Main",
                "city": "Bengaluru",
                "pincode": "560008",
            },
        )

        # 2. Categories (4 product, 4 food)
        categories_data = [
            # Product Categories
            {
                "name": "Fresh Produce",
                "category_type": "product",
                "description": "Farm-fresh organic fruits, veggies & daily greens.",
                "icon": "leaf",
                "color": "#10B981",
                "image_url": "/images/prod-produce.jpg",
            },
            {
                "name": "Drinks & Pantry",
                "category_type": "product",
                "description": "Small-batch cold brews, teas & artisan staples.",
                "icon": "coffee",
                "color": "#F59E0B",
                "image_url": "/images/prod-coffee.jpg",
            },
            {
                "name": "Tech & Gadgets",
                "category_type": "product",
                "description": "Audio gear, wearables & sleek everyday tech.",
                "icon": "headphones",
                "color": "#7C3AED",
                "image_url": "/images/prod-headphones.jpg",
            },
            {
                "name": "Style & Essentials",
                "category_type": "product",
                "description": "Footwear, self-care & curated home drops.",
                "icon": "sparkles",
                "color": "#EC4899",
                "image_url": "/images/prod-sneakers.jpg",
            },
            # Restaurant Food Categories
            {
                "name": "Wood-Fired Pizza",
                "category_type": "food",
                "description": "Blistered Neapolitan pies baked at 450°C.",
                "icon": "pizza",
                "color": "#FF5A36",
                "image_url": "/images/dish-pizza.jpg",
            },
            {
                "name": "Burgers & Fries",
                "category_type": "food",
                "description": "Crispy-edge smash burgers & loaded golden fries.",
                "icon": "flame",
                "color": "#F97316",
                "image_url": "/images/dish-burger.jpg",
            },
            {
                "name": "Asian Bowls",
                "category_type": "food",
                "description": "Rich ramen broths, dumplings & chili oil noodles.",
                "icon": "soup",
                "color": "#EAB308",
                "image_url": "/images/dish-ramen.jpg",
            },
            {
                "name": "Desserts & Shakes",
                "category_type": "food",
                "description": "Artisan cheesecakes, macarons & iced matcha.",
                "icon": "cake",
                "color": "#F43F5E",
                "image_url": "/images/dish-cake.jpg",
            },
        ]

        cat_map = {}
        for cdata in categories_data:
            cat, _ = Category.objects.update_or_create(name=cdata["name"], defaults=cdata)
            cat_map[cat.name] = cat

        # 3. Restaurants (4)
        restaurants_data = [
            {
                "name": "Saffron & Fire",
                "cuisine": "Wood-Fired Pizza & Italian",
                "description": "Slow-fermented 48-hour sourdough pizzas kissed by oak flames, topped with San Marzano tomatoes and buffalo mozzarella.",
                "address": "18 Church Street, Central District",
                "phone": "080-4112-8900",
                "rating": Decimal("4.9"),
                "delivery_time": "20-30 min",
                "min_order": Decimal("199.00"),
                "delivery_fee": Decimal("29.00"),
                "accent_color": "#FF5A36",
                "image_url": "/images/rest-pizza.jpg",
                "is_open": True,
                "is_featured": True,
            },
            {
                "name": "Bun & Sizzle",
                "cuisine": "Gourmet Smash Burgers",
                "description": "Crispy-edged double smash patties, toasted golden brioche buns, house coral sauce, and rosemary-sea-salt fries.",
                "address": "74 Koramangala 4th Block",
                "phone": "080-4221-5400",
                "rating": Decimal("4.8"),
                "delivery_time": "25-35 min",
                "min_order": Decimal("179.00"),
                "delivery_fee": Decimal("25.00"),
                "accent_color": "#F97316",
                "image_url": "/images/rest-burger.jpg",
                "is_open": True,
                "is_featured": True,
            },
            {
                "name": "Noodle District",
                "cuisine": "Ramen & Pan-Asian Bowls",
                "description": "Steaming spicy miso ramen, crisp pan-seared gyoza, and hand-pulled chili oil noodles inspired by Tokyo & Taipei night markets.",
                "address": "22 Indiranagar 100ft Road",
                "phone": "080-4339-1122",
                "rating": Decimal("4.7"),
                "delivery_time": "25-40 min",
                "min_order": Decimal("220.00"),
                "delivery_fee": Decimal("35.00"),
                "accent_color": "#EAB308",
                "image_url": "/images/rest-asian.jpg",
                "is_open": True,
                "is_featured": True,
            },
            {
                "name": "Sugar Cloud Bakery",
                "cuisine": "Desserts, Cakes & Matcha",
                "description": "Sunlit boutique patisserie whipping up triple-berry cheesecakes, flaky butter croissants, pastel macarons, and ceremonial matcha.",
                "address": "9 Lavelle Road Courtyard",
                "phone": "080-4455-7766",
                "rating": Decimal("4.9"),
                "delivery_time": "15-25 min",
                "min_order": Decimal("149.00"),
                "delivery_fee": Decimal("19.00"),
                "accent_color": "#F43F5E",
                "image_url": "/images/rest-bakery.jpg",
                "is_open": True,
                "is_featured": True,
            },
        ]

        rest_map = {}
        for rdata in restaurants_data:
            rest, _ = Restaurant.objects.update_or_create(name=rdata["name"], defaults=rdata)
            rest_map[rest.name] = rest

        # 4. Products (8) & Restaurant Menu Items (12)
        items_data = [
            # --- STORE PRODUCTS ---
            {
                "name": "Aurora Wireless Headphones",
                "item_type": "product",
                "category": cat_map["Tech & Gadgets"],
                "restaurant": None,
                "description": "Studio-grade active noise cancellation wrapped in vibrant matte coral and warm cream. 40-hour battery life and spatial audio.",
                "price": Decimal("4999.00"),
                "discount_price": Decimal("3799.00"),
                "stock": 24,
                "unit": "1 unit",
                "is_veg": True,
                "is_featured": True,
                "rating": Decimal("4.9"),
                "prep_time": "Express Delivery",
                "image_url": "/images/prod-headphones.jpg",
            },
            {
                "name": "Organic Harvest Fruit & Veggie Crate",
                "item_type": "product",
                "category": cat_map["Fresh Produce"],
                "restaurant": None,
                "description": "Hand-picked morning crate loaded with Alphonso mangoes, sweet strawberries, blueberries, Hass avocados, cherry tomatoes & kale.",
                "price": Decimal("899.00"),
                "discount_price": Decimal("699.00"),
                "stock": 35,
                "unit": "3.5 kg box",
                "is_veg": True,
                "is_featured": True,
                "rating": Decimal("4.8"),
                "prep_time": "Same-day Fresh",
                "image_url": "/images/prod-produce.jpg",
            },
            {
                "name": "Amber Roast Cold Brew Concentrate",
                "item_type": "product",
                "category": cat_map["Drinks & Pantry"],
                "restaurant": None,
                "description": "18-hour slow-steeped single-origin Arabica coffee with velvety notes of dark cacao, caramel & toasted hazelnut. Makes 8 iced glasses.",
                "price": Decimal("499.00"),
                "discount_price": Decimal("399.00"),
                "stock": 40,
                "unit": "500 ml bottle",
                "is_veg": True,
                "is_featured": True,
                "rating": Decimal("4.8"),
                "prep_time": "Express Delivery",
                "image_url": "/images/prod-coffee.jpg",
            },
            {
                "name": "SolarStride Retro Sneakers",
                "item_type": "product",
                "category": cat_map["Style & Essentials"],
                "restaurant": None,
                "description": "Breathable mesh and plush suede runners in signature coral, cream, and sage green. Cloud-foam sole built for all-day movement.",
                "price": Decimal("3499.00"),
                "discount_price": Decimal("2799.00"),
                "stock": 18,
                "unit": "1 pair",
                "is_veg": True,
                "is_featured": True,
                "rating": Decimal("4.7"),
                "prep_time": "24-hour Dispatch",
                "image_url": "/images/prod-sneakers.jpg",
            },
            {
                "name": "PulseFit Coral Smartwatch",
                "item_type": "product",
                "category": cat_map["Tech & Gadgets"],
                "restaurant": None,
                "description": "Minimalist AMOLED smartwatch with terracotta coral strap, heart-rate tracking, sleep insights & 7-day battery life.",
                "price": Decimal("2999.00"),
                "discount_price": Decimal("2399.00"),
                "stock": 15,
                "unit": "1 unit",
                "is_veg": True,
                "is_featured": False,
                "rating": Decimal("4.6"),
                "prep_time": "Express Delivery",
                "image_url": "/images/prod-smartwatch.jpg",
            },
            {
                "name": "Sunlit Berry & Mango Duo Pack",
                "item_type": "product",
                "category": cat_map["Fresh Produce"],
                "restaurant": None,
                "description": "Sweetest seasonal mangoes paired with chilled punnets of plump strawberries and antioxidant-rich blueberries.",
                "price": Decimal("549.00"),
                "discount_price": None,
                "stock": 28,
                "unit": "1.2 kg pack",
                "is_veg": True,
                "is_featured": False,
                "rating": Decimal("4.7"),
                "prep_time": "Same-day Fresh",
                "image_url": "/images/prod-produce.jpg",
            },
            {
                "name": "GlowDrop Botanical Serum & Watch Set",
                "item_type": "product",
                "category": cat_map["Style & Essentials"],
                "restaurant": None,
                "description": "Curated vitamin-C botanical serum in UV amber glass bundled with our everyday minimalist coral lifestyle band.",
                "price": Decimal("1899.00"),
                "discount_price": Decimal("1499.00"),
                "stock": 8,
                "unit": "Gift Bundle",
                "is_veg": True,
                "is_featured": False,
                "rating": Decimal("4.8"),
                "prep_time": "Express Delivery",
                "image_url": "/images/prod-smartwatch.jpg",
            },
            {
                "name": "Oat-Swirl Iced Latte Kit",
                "item_type": "product",
                "category": cat_map["Drinks & Pantry"],
                "restaurant": None,
                "description": "Everything you need for cafe-style cold coffee at home: Arabica cold brew bottle, barista oat milk, and bamboo straw.",
                "price": Decimal("649.00"),
                "discount_price": Decimal("549.00"),
                "stock": 22,
                "unit": "3-piece kit",
                "is_veg": True,
                "is_featured": False,
                "rating": Decimal("4.9"),
                "prep_time": "Express Delivery",
                "image_url": "/images/prod-coffee.jpg",
            },
            # --- RESTAURANT MENU ITEMS ---
            {
                "name": "Truffle Margherita Pizza",
                "item_type": "food",
                "category": cat_map["Wood-Fired Pizza"],
                "restaurant": rest_map["Saffron & Fire"],
                "description": "Wood-fired sourdough crust, crushed San Marzano tomato sauce, bubbling buffalo mozzarella, fresh basil & extra-virgin truffle oil.",
                "price": Decimal("429.00"),
                "discount_price": Decimal("369.00"),
                "stock": 40,
                "unit": "10 inch",
                "is_veg": True,
                "is_featured": True,
                "rating": Decimal("4.9"),
                "prep_time": "18-22 min",
                "image_url": "/images/dish-pizza.jpg",
            },
            {
                "name": "Smoky Basil Burrata Pie",
                "item_type": "food",
                "category": cat_map["Wood-Fired Pizza"],
                "restaurant": rest_map["Saffron & Fire"],
                "description": "Charred Neapolitan base crowned with creamy fresh burrata, roasted cherry tomatoes, chili flakes & sweet basil pesto.",
                "price": Decimal("499.00"),
                "discount_price": None,
                "stock": 30,
                "unit": "10 inch",
                "is_veg": True,
                "is_featured": False,
                "rating": Decimal("4.8"),
                "prep_time": "20-25 min",
                "image_url": "/images/dish-pizza.jpg",
            },
            {
                "name": "Fiery Diavola Pepperoni Pizza",
                "item_type": "food",
                "category": cat_map["Wood-Fired Pizza"],
                "restaurant": rest_map["Saffron & Fire"],
                "description": "Crispy pepperoni cups, hot honey drizzle, smoked mozzarella & crushed chili over blistering oak-fired dough.",
                "price": Decimal("529.00"),
                "discount_price": Decimal("469.00"),
                "stock": 25,
                "unit": "10 inch",
                "is_veg": False,
                "is_featured": False,
                "rating": Decimal("4.9"),
                "prep_time": "20-25 min",
                "image_url": "/images/dish-pizza.jpg",
            },
            {
                "name": "Double Smash Cheddar Burger",
                "item_type": "food",
                "category": cat_map["Burgers & Fries"],
                "restaurant": rest_map["Bun & Sizzle"],
                "description": "Two juicy crispy-edge smash patties, double aged cheddar, caramelized onions, crisp lettuce & signature coral dip on brioche.",
                "price": Decimal("349.00"),
                "discount_price": Decimal("299.00"),
                "stock": 45,
                "unit": "Burger + Fries",
                "is_veg": False,
                "is_featured": True,
                "rating": Decimal("4.9"),
                "prep_time": "15-20 min",
                "image_url": "/images/dish-burger.jpg",
            },
            {
                "name": "Crispy Truffle Shroom Burger",
                "item_type": "food",
                "category": cat_map["Burgers & Fries"],
                "restaurant": rest_map["Bun & Sizzle"],
                "description": "Golden panko-crusted portobello patty stacked with melted gouda, pickled jalapeños & roasted garlic aioli.",
                "price": Decimal("299.00"),
                "discount_price": None,
                "stock": 32,
                "unit": "Burger + Fries",
                "is_veg": True,
                "is_featured": False,
                "rating": Decimal("4.7"),
                "prep_time": "15-20 min",
                "image_url": "/images/dish-burger.jpg",
            },
            {
                "name": "Loaded Coral Dip Fries Combo",
                "item_type": "food",
                "category": cat_map["Burgers & Fries"],
                "restaurant": rest_map["Bun & Sizzle"],
                "description": "Triple-cooked golden skin-on fries tossed in smoked paprika sea salt with duo of coral dip and melted cheddar sauce.",
                "price": Decimal("199.00"),
                "discount_price": Decimal("159.00"),
                "stock": 50,
                "unit": "Large Share Box",
                "is_veg": True,
                "is_featured": False,
                "rating": Decimal("4.6"),
                "prep_time": "10-15 min",
                "image_url": "/images/dish-burger.jpg",
            },
            {
                "name": "Spicy Miso Ramen Bowl",
                "item_type": "food",
                "category": cat_map["Asian Bowls"],
                "restaurant": rest_map["Noodle District"],
                "description": "Slow-simmered umami miso broth swirled with fragrant chili oil, springy noodles, jammy soft-boiled egg, sweet corn, nori & scallions.",
                "price": Decimal("399.00"),
                "discount_price": Decimal("349.00"),
                "stock": 30,
                "unit": "Regular Bowl",
                "is_veg": False,
                "is_featured": True,
                "rating": Decimal("4.9"),
                "prep_time": "18-24 min",
                "image_url": "/images/dish-ramen.jpg",
            },
            {
                "name": "Crispy Gyoza & Chili Noodles",
                "item_type": "food",
                "category": cat_map["Asian Bowls"],
                "restaurant": rest_map["Noodle District"],
                "description": "Six lacy pan-fried veggie dumplings paired with glossy garlic-sesame chili oil noodles and toasted white sesame.",
                "price": Decimal("329.00"),
                "discount_price": Decimal("279.00"),
                "stock": 38,
                "unit": "Combo Plate",
                "is_veg": True,
                "is_featured": True,
                "rating": Decimal("4.8"),
                "prep_time": "15-20 min",
                "image_url": "/images/dish-dumplings.jpg",
            },
            {
                "name": "Golden Sesame Tofu Ramen",
                "item_type": "food",
                "category": cat_map["Asian Bowls"],
                "restaurant": rest_map["Noodle District"],
                "description": "Silky roasted-sesame vegetable broth loaded with crispy glazed tofu, bok choy, shiitake mushrooms & scallion oil.",
                "price": Decimal("359.00"),
                "discount_price": None,
                "stock": 26,
                "unit": "Regular Bowl",
                "is_veg": True,
                "is_featured": False,
                "rating": Decimal("4.7"),
                "prep_time": "18-22 min",
                "image_url": "/images/dish-ramen.jpg",
            },
            {
                "name": "Triple Berry Velvet Cheesecake",
                "item_type": "food",
                "category": cat_map["Desserts & Shakes"],
                "restaurant": rest_map["Sugar Cloud Bakery"],
                "description": "Creamy whipped vanilla bean cheesecake on crisp biscuit base glazed with bright raspberry coulis and crowned with fresh berries.",
                "price": Decimal("269.00"),
                "discount_price": Decimal("229.00"),
                "stock": 20,
                "unit": "1 generous slice",
                "is_veg": True,
                "is_featured": True,
                "rating": Decimal("4.9"),
                "prep_time": "10 min",
                "image_url": "/images/dish-cake.jpg",
            },
            {
                "name": "Iced Uji Matcha & Mango Duo",
                "item_type": "food",
                "category": cat_map["Desserts & Shakes"],
                "restaurant": rest_map["Sugar Cloud Bakery"],
                "description": "Ceremonial-grade iced matcha latte paired with sunny Alphonso mango passionfruit smoothie and two pastel macarons.",
                "price": Decimal("319.00"),
                "discount_price": Decimal("269.00"),
                "stock": 28,
                "unit": "2 glasses + treats",
                "is_veg": True,
                "is_featured": True,
                "rating": Decimal("4.8"),
                "prep_time": "10-12 min",
                "image_url": "/images/dish-drinks.jpg",
            },
            {
                "name": "Alphonso Mango Cream Smoothie",
                "item_type": "food",
                "category": cat_map["Desserts & Shakes"],
                "restaurant": rest_map["Sugar Cloud Bakery"],
                "description": "Thick, vibrant chilled smoothie blended with sweet ripe mangoes, hint of passionfruit & silky coconut cream.",
                "price": Decimal("189.00"),
                "discount_price": None,
                "stock": 9,
                "unit": "350 ml glass",
                "is_veg": True,
                "is_featured": False,
                "rating": Decimal("4.7"),
                "prep_time": "8-10 min",
                "image_url": "/images/dish-drinks.jpg",
            },
        ]

        prod_map = {}
        for item in items_data:
            obj, _ = Product.objects.update_or_create(name=item["name"], defaults=item)
            prod_map[obj.name] = obj

        # 5. Sample Orders (only if demo user has none yet)
        if not Order.objects.filter(user=demo_user).exists():
            o1 = Order.objects.create(
                user=demo_user,
                full_name="Aarav Sharma",
                phone="9123456789",
                address="42 Sunset Residency, 12th Main",
                city="Bengaluru",
                pincode="560008",
                notes="Please ring the bell once.",
                payment_method="COD",
                status="delivered",
                subtotal=Decimal("718.00"),
                delivery_fee=Decimal("0.00"),
                tax=Decimal("35.90"),
                total=Decimal("753.90"),
            )
            p1 = prod_map["Truffle Margherita Pizza"]
            p2 = prod_map["Spicy Miso Ramen Bowl"]
            OrderItem.objects.create(
                order=o1, product=p1, product_name=p1.name, item_type=p1.item_type,
                restaurant_name=p1.restaurant.name, image_url=p1.image_url,
                unit_price=p1.effective_price, quantity=1, line_total=p1.effective_price,
            )
            OrderItem.objects.create(
                order=o1, product=p2, product_name=p2.name, item_type=p2.item_type,
                restaurant_name=p2.restaurant.name, image_url=p2.image_url,
                unit_price=p2.effective_price, quantity=1, line_total=p2.effective_price,
            )

            o2 = Order.objects.create(
                user=demo_user,
                full_name="Aarav Sharma",
                phone="9123456789",
                address="42 Sunset Residency, 12th Main",
                city="Bengaluru",
                pincode="560008",
                notes="Call when downstairs.",
                payment_method="COD",
                status="preparing",
                subtotal=Decimal("699.00"),
                delivery_fee=Decimal("0.00"),
                tax=Decimal("34.95"),
                total=Decimal("733.95"),
            )
            p3 = prod_map["Organic Harvest Fruit & Veggie Crate"]
            OrderItem.objects.create(
                order=o2, product=p3, product_name=p3.name, item_type=p3.item_type,
                restaurant_name="", image_url=p3.image_url,
                unit_price=p3.effective_price, quantity=1, line_total=p3.effective_price,
            )

        self.stdout.write(
            self.style.SUCCESS(
                "ZestCart seed complete!\n"
                "  Admin login:    admin / admin123\n"
                "  Customer login: demo  / demo123\n"
                f"  Categories:     {Category.objects.count()}\n"
                f"  Restaurants:    {Restaurant.objects.count()}\n"
                f"  Products/Dishes:{Product.objects.count()}\n"
                f"  Orders:         {Order.objects.count()}"
            )
        )
