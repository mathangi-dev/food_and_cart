export const PREVIEW_CATEGORIES = [
  { id: 1, name: "Fresh Produce", slug: "fresh-produce", category_type: "product", description: "Farm-fresh organic fruits, veggies & daily greens.", icon: "leaf", color: "#10B981", image_url: "/images/prod-produce.jpg", display_image: "/images/prod-produce.jpg", is_active: true, item_count: 2 },
  { id: 2, name: "Drinks & Pantry", slug: "drinks-pantry", category_type: "product", description: "Small-batch cold brews, teas & artisan staples.", icon: "coffee", color: "#F59E0B", image_url: "/images/prod-coffee.jpg", display_image: "/images/prod-coffee.jpg", is_active: true, item_count: 2 },
  { id: 3, name: "Tech & Gadgets", slug: "tech-gadgets", category_type: "product", description: "Audio gear, wearables & sleek everyday tech.", icon: "headphones", color: "#7C3AED", image_url: "/images/prod-headphones.jpg", display_image: "/images/prod-headphones.jpg", is_active: true, item_count: 2 },
  { id: 4, name: "Style & Essentials", slug: "style-essentials", category_type: "product", description: "Footwear, self-care & curated home drops.", icon: "sparkles", color: "#EC4899", image_url: "/images/prod-sneakers.jpg", display_image: "/images/prod-sneakers.jpg", is_active: true, item_count: 2 },
  { id: 5, name: "Wood-Fired Pizza", slug: "wood-fired-pizza", category_type: "food", description: "Blistered Neapolitan pies baked at 450°C.", icon: "pizza", color: "#FF5A36", image_url: "/images/dish-pizza.jpg", display_image: "/images/dish-pizza.jpg", is_active: true, item_count: 3 },
  { id: 6, name: "Burgers & Fries", slug: "burgers-fries", category_type: "food", description: "Crispy-edge smash burgers & loaded golden fries.", icon: "flame", color: "#F97316", image_url: "/images/dish-burger.jpg", display_image: "/images/dish-burger.jpg", is_active: true, item_count: 3 },
  { id: 7, name: "Asian Bowls", slug: "asian-bowls", category_type: "food", description: "Rich ramen broths, dumplings & chili oil noodles.", icon: "soup", color: "#EAB308", image_url: "/images/dish-ramen.jpg", display_image: "/images/dish-ramen.jpg", is_active: true, item_count: 3 },
  { id: 8, name: "Desserts & Shakes", slug: "desserts-shakes", category_type: "food", description: "Artisan cheesecakes, macarons & iced matcha.", icon: "cake", color: "#F43F5E", image_url: "/images/dish-cake.jpg", display_image: "/images/dish-cake.jpg", is_active: true, item_count: 3 },
];

export const PREVIEW_RESTAURANTS = [
  {
    id: 1,
    name: "Saffron & Fire",
    slug: "saffron-fire",
    cuisine: "Wood-Fired Pizza & Italian",
    description: "Slow-fermented 48-hour sourdough pizzas kissed by oak flames, topped with San Marzano tomatoes and buffalo mozzarella.",
    address: "18 Church Street, Central District",
    phone: "080-4112-8900",
    rating: "4.9",
    delivery_time: "20-30 min",
    min_order: "199.00",
    delivery_fee: "29.00",
    accent_color: "#FF5A36",
    image_url: "/images/rest-pizza.jpg",
    display_image: "/images/rest-pizza.jpg",
    is_open: true,
    is_featured: true,
    menu_count: 3,
  },
  {
    id: 2,
    name: "Bun & Sizzle",
    slug: "bun-sizzle",
    cuisine: "Gourmet Smash Burgers",
    description: "Crispy-edged double smash patties, toasted golden brioche buns, house coral sauce, and rosemary-sea-salt fries.",
    address: "74 Koramangala 4th Block",
    phone: "080-4221-5400",
    rating: "4.8",
    delivery_time: "25-35 min",
    min_order: "179.00",
    delivery_fee: "25.00",
    accent_color: "#F97316",
    image_url: "/images/rest-burger.jpg",
    display_image: "/images/rest-burger.jpg",
    is_open: true,
    is_featured: true,
    menu_count: 3,
  },
  {
    id: 3,
    name: "Noodle District",
    slug: "noodle-district",
    cuisine: "Ramen & Pan-Asian Bowls",
    description: "Steaming spicy miso ramen, crisp pan-seared gyoza, and hand-pulled chili oil noodles inspired by Tokyo & Taipei night markets.",
    address: "22 Indiranagar 100ft Road",
    phone: "080-4339-1122",
    rating: "4.7",
    delivery_time: "25-40 min",
    min_order: "220.00",
    delivery_fee: "35.00",
    accent_color: "#EAB308",
    image_url: "/images/rest-asian.jpg",
    display_image: "/images/rest-asian.jpg",
    is_open: true,
    is_featured: true,
    menu_count: 3,
  },
  {
    id: 4,
    name: "Sugar Cloud Bakery",
    slug: "sugar-cloud-bakery",
    cuisine: "Desserts, Cakes & Matcha",
    description: "Sunlit boutique patisserie whipping up triple-berry cheesecakes, flaky butter croissants, pastel macarons, and ceremonial matcha.",
    address: "9 Lavelle Road Courtyard",
    phone: "080-4455-7766",
    rating: "4.9",
    delivery_time: "15-25 min",
    min_order: "149.00",
    delivery_fee: "19.00",
    accent_color: "#F43F5E",
    image_url: "/images/rest-bakery.jpg",
    display_image: "/images/rest-bakery.jpg",
    is_open: true,
    is_featured: true,
    menu_count: 3,
  },
];

const catById = Object.fromEntries(PREVIEW_CATEGORIES.map((c) => [c.id, c]));
const restById = Object.fromEntries(PREVIEW_RESTAURANTS.map((r) => [r.id, r]));

const makeItem = (raw) => {
  const cat = catById[raw.category];
  const rest = raw.restaurant ? restById[raw.restaurant] : null;
  const effective = raw.discount_price && Number(raw.discount_price) < Number(raw.price)
    ? raw.discount_price
    : raw.price;
  const discountPct = raw.discount_price && Number(raw.price) > 0 && Number(raw.discount_price) < Number(raw.price)
    ? Math.round(((Number(raw.price) - Number(raw.discount_price)) / Number(raw.price)) * 100)
    : 0;
  return {
    ...raw,
    category_name: cat?.name || "",
    category_slug: cat?.slug || "",
    category_color: cat?.color || "#FF5A36",
    restaurant_name: rest?.name || "",
    restaurant_slug: rest?.slug || "",
    restaurant_delivery_time: rest?.delivery_time || "",
    effective_price: effective,
    discount_percent: discountPct,
    display_image: raw.image_url,
    is_available: true,
  };
};

export const PREVIEW_PRODUCTS = [
  makeItem({ id: 1, name: "Aurora Wireless Headphones", slug: "aurora-wireless-headphones", item_type: "product", category: 3, restaurant: null, description: "Studio-grade active noise cancellation wrapped in vibrant matte coral and warm cream. 40-hour battery life and spatial audio.", price: "4999.00", discount_price: "3799.00", stock: 24, unit: "1 unit", is_veg: true, is_featured: true, rating: "4.9", prep_time: "Express Delivery", image_url: "/images/prod-headphones.jpg" }),
  makeItem({ id: 2, name: "Organic Harvest Fruit & Veggie Crate", slug: "organic-harvest-crate", item_type: "product", category: 1, restaurant: null, description: "Hand-picked morning crate loaded with Alphonso mangoes, sweet strawberries, blueberries, Hass avocados, cherry tomatoes & kale.", price: "899.00", discount_price: "699.00", stock: 35, unit: "3.5 kg box", is_veg: true, is_featured: true, rating: "4.8", prep_time: "Same-day Fresh", image_url: "/images/prod-produce.jpg" }),
  makeItem({ id: 3, name: "Amber Roast Cold Brew Concentrate", slug: "amber-roast-cold-brew", item_type: "product", category: 2, restaurant: null, description: "18-hour slow-steeped single-origin Arabica coffee with velvety notes of dark cacao, caramel & toasted hazelnut. Makes 8 iced glasses.", price: "499.00", discount_price: "399.00", stock: 40, unit: "500 ml bottle", is_veg: true, is_featured: true, rating: "4.8", prep_time: "Express Delivery", image_url: "/images/prod-coffee.jpg" }),
  makeItem({ id: 4, name: "SolarStride Retro Sneakers", slug: "solarstride-retro-sneakers", item_type: "product", category: 4, restaurant: null, description: "Breathable mesh and plush suede runners in signature coral, cream, and sage green. Cloud-foam sole built for all-day movement.", price: "3499.00", discount_price: "2799.00", stock: 18, unit: "1 pair", is_veg: true, is_featured: true, rating: "4.7", prep_time: "24-hour Dispatch", image_url: "/images/prod-sneakers.jpg" }),
  makeItem({ id: 5, name: "PulseFit Coral Smartwatch", slug: "pulsefit-coral-smartwatch", item_type: "product", category: 3, restaurant: null, description: "Minimalist AMOLED smartwatch with terracotta coral strap, heart-rate tracking, sleep insights & 7-day battery life.", price: "2999.00", discount_price: "2399.00", stock: 15, unit: "1 unit", is_veg: true, is_featured: false, rating: "4.6", prep_time: "Express Delivery", image_url: "/images/prod-smartwatch.jpg" }),
  makeItem({ id: 6, name: "Sunlit Berry & Mango Duo Pack", slug: "sunlit-berry-mango-pack", item_type: "product", category: 1, restaurant: null, description: "Sweetest seasonal mangoes paired with chilled punnets of plump strawberries and antioxidant-rich blueberries.", price: "549.00", discount_price: null, stock: 28, unit: "1.2 kg pack", is_veg: true, is_featured: false, rating: "4.7", prep_time: "Same-day Fresh", image_url: "/images/prod-produce.jpg" }),
  makeItem({ id: 7, name: "GlowDrop Botanical Serum & Watch Set", slug: "glowdrop-serum-watch-set", item_type: "product", category: 4, restaurant: null, description: "Curated vitamin-C botanical serum in UV amber glass bundled with our everyday minimalist coral lifestyle band.", price: "1899.00", discount_price: "1499.00", stock: 8, unit: "Gift Bundle", is_veg: true, is_featured: false, rating: "4.8", prep_time: "Express Delivery", image_url: "/images/prod-smartwatch.jpg" }),
  makeItem({ id: 8, name: "Oat-Swirl Iced Latte Kit", slug: "oat-swirl-iced-latte-kit", item_type: "product", category: 2, restaurant: null, description: "Everything you need for cafe-style cold coffee at home: Arabica cold brew bottle, barista oat milk, and bamboo straw.", price: "649.00", discount_price: "549.00", stock: 22, unit: "3-piece kit", is_veg: true, is_featured: false, rating: "4.9", prep_time: "Express Delivery", image_url: "/images/prod-coffee.jpg" }),
  makeItem({ id: 9, name: "Truffle Margherita Pizza", slug: "truffle-margherita-pizza", item_type: "food", category: 5, restaurant: 1, description: "Wood-fired sourdough crust, crushed San Marzano tomato sauce, bubbling buffalo mozzarella, fresh basil & extra-virgin truffle oil.", price: "429.00", discount_price: "369.00", stock: 40, unit: "10 inch", is_veg: true, is_featured: true, rating: "4.9", prep_time: "18-22 min", image_url: "/images/dish-pizza.jpg" }),
  makeItem({ id: 10, name: "Smoky Basil Burrata Pie", slug: "smoky-basil-burrata-pie", item_type: "food", category: 5, restaurant: 1, description: "Charred Neapolitan base crowned with creamy fresh burrata, roasted cherry tomatoes, chili flakes & sweet basil pesto.", price: "499.00", discount_price: null, stock: 30, unit: "10 inch", is_veg: true, is_featured: false, rating: "4.8", prep_time: "20-25 min", image_url: "/images/dish-pizza.jpg" }),
  makeItem({ id: 11, name: "Fiery Diavola Pepperoni Pizza", slug: "fiery-diavola-pepperoni", item_type: "food", category: 5, restaurant: 1, description: "Crispy pepperoni cups, hot honey drizzle, smoked mozzarella & crushed chili over blistering oak-fired dough.", price: "529.00", discount_price: "469.00", stock: 25, unit: "10 inch", is_veg: false, is_featured: false, rating: "4.9", prep_time: "20-25 min", image_url: "/images/dish-pizza.jpg" }),
  makeItem({ id: 12, name: "Double Smash Cheddar Burger", slug: "double-smash-cheddar-burger", item_type: "food", category: 6, restaurant: 2, description: "Two juicy crispy-edge smash patties, double aged cheddar, caramelized onions, crisp lettuce & signature coral dip on brioche.", price: "349.00", discount_price: "299.00", stock: 45, unit: "Burger + Fries", is_veg: false, is_featured: true, rating: "4.9", prep_time: "15-20 min", image_url: "/images/dish-burger.jpg" }),
  makeItem({ id: 13, name: "Crispy Truffle Shroom Burger", slug: "crispy-truffle-shroom-burger", item_type: "food", category: 6, restaurant: 2, description: "Golden panko-crusted portobello patty stacked with melted gouda, pickled jalapeños & roasted garlic aioli.", price: "299.00", discount_price: null, stock: 32, unit: "Burger + Fries", is_veg: true, is_featured: false, rating: "4.7", prep_time: "15-20 min", image_url: "/images/dish-burger.jpg" }),
  makeItem({ id: 14, name: "Loaded Coral Dip Fries Combo", slug: "loaded-coral-dip-fries", item_type: "food", category: 6, restaurant: 2, description: "Triple-cooked golden skin-on fries tossed in smoked paprika sea salt with duo of coral dip and melted cheddar sauce.", price: "199.00", discount_price: "159.00", stock: 50, unit: "Large Share Box", is_veg: true, is_featured: false, rating: "4.6", prep_time: "10-15 min", image_url: "/images/dish-burger.jpg" }),
  makeItem({ id: 15, name: "Spicy Miso Ramen Bowl", slug: "spicy-miso-ramen-bowl", item_type: "food", category: 7, restaurant: 3, description: "Slow-simmered umami miso broth swirled with fragrant chili oil, springy noodles, jammy soft-boiled egg, sweet corn, nori & scallions.", price: "399.00", discount_price: "349.00", stock: 30, unit: "Regular Bowl", is_veg: false, is_featured: true, rating: "4.9", prep_time: "18-24 min", image_url: "/images/dish-ramen.jpg" }),
  makeItem({ id: 16, name: "Crispy Gyoza & Chili Noodles", slug: "crispy-gyoza-chili-noodles", item_type: "food", category: 7, restaurant: 3, description: "Six lacy pan-fried veggie dumplings paired with glossy garlic-sesame chili oil noodles and toasted white sesame.", price: "329.00", discount_price: "279.00", stock: 38, unit: "Combo Plate", is_veg: true, is_featured: true, rating: "4.8", prep_time: "15-20 min", image_url: "/images/dish-dumplings.jpg" }),
  makeItem({ id: 17, name: "Golden Sesame Tofu Ramen", slug: "golden-sesame-tofu-ramen", item_type: "food", category: 7, restaurant: 3, description: "Silky roasted-sesame vegetable broth loaded with crispy glazed tofu, bok choy, shiitake mushrooms & scallion oil.", price: "359.00", discount_price: null, stock: 26, unit: "Regular Bowl", is_veg: true, is_featured: false, rating: "4.7", prep_time: "18-22 min", image_url: "/images/dish-ramen.jpg" }),
  makeItem({ id: 18, name: "Triple Berry Velvet Cheesecake", slug: "triple-berry-velvet-cheesecake", item_type: "food", category: 8, restaurant: 4, description: "Creamy whipped vanilla bean cheesecake on crisp biscuit base glazed with bright raspberry coulis and crowned with fresh berries.", price: "269.00", discount_price: "229.00", stock: 20, unit: "1 generous slice", is_veg: true, is_featured: true, rating: "4.9", prep_time: "10 min", image_url: "/images/dish-cake.jpg" }),
  makeItem({ id: 19, name: "Iced Uji Matcha & Mango Duo", slug: "iced-matcha-mango-duo", item_type: "food", category: 8, restaurant: 4, description: "Ceremonial-grade iced matcha latte paired with sunny Alphonso mango passionfruit smoothie and two pastel macarons.", price: "319.00", discount_price: "269.00", stock: 28, unit: "2 glasses + treats", is_veg: true, is_featured: true, rating: "4.8", prep_time: "10-12 min", image_url: "/images/dish-drinks.jpg" }),
  makeItem({ id: 20, name: "Alphonso Mango Cream Smoothie", slug: "alphonso-mango-cream-smoothie", item_type: "food", category: 8, restaurant: 4, description: "Thick, vibrant chilled smoothie blended with sweet ripe mangoes, hint of passionfruit & silky coconut cream.", price: "189.00", discount_price: null, stock: 9, unit: "350 ml glass", is_veg: true, is_featured: false, rating: "4.7", prep_time: "8-10 min", image_url: "/images/dish-drinks.jpg" }),
];
