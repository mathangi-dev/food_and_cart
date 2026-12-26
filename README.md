# ZestCart — Dynamic E-Commerce Website for Products & Restaurants

A full-stack e-commerce and restaurant menu platform built with **React (Vite + Tailwind CSS)**, **Django REST Framework**, and **MySQL** — featuring a vibrant UI/UX, user authentication, combined cart & **Cash on Delivery / Pay on Pickup** checkout (no online payment), order tracking, and a full **Admin CRUD Panel**.

---

## Requirements Checklist

- **Frontend**: React 18 + Vite + Tailwind CSS v4 + React Router + Lucide Icons
- **Backend**: Django + Django REST Framework + Token Authentication + CORS
- **Database**: MySQL (`food_and_cart_db` via `PyMySQL`)
- **Authentication**: User Registration (`/register`) and Login (`/login`) with username or email
- **Catalog**: Dynamic database-backed **Store Products** and **Restaurant Menus** with filtering, veg-only toggle, search, sorting & detail views
- **Cart & Orders (No Online Payment)**: Persistent DB-synced cart (guest cart merges automatically on login), **Cash on Delivery (COD)** & **Pay on Pickup** checkout, stock deduction, order receipt & **My Orders** status timeline
- **Admin Panel (`/admin`)**: Full Add, Edit & Delete CRUD for **Products & Menu Items**, **Restaurants**, **Categories**, **Orders** (status workflow + delete), and **Users** (roles/status/delete), plus live KPI overview dashboard & Django Admin (`/django-admin/`)

---

## Demo Accounts (created by `seed_data`)

| Role | Username | Password |
|------|----------|----------|
| **Admin Panel** | `admin` | `admin123` |
| **Customer** | `demo` | `demo123` |

---

## Project Structure

```
food_and_cart/
├── backend/
│   ├── config/          # Django settings, PyMySQL driver config, root URLs
│   ├── accounts/        # UserProfile, register/login/logout/me, admin user management
│   ├── categories/      # Product & food categories CRUD API
│   ├── products/        # Restaurants, Products & Menu Items CRUD + seed_data command
│   ├── cart/            # DB-backed Cart & CartItem APIs (+ guest cart sync)
│   ├── orders/          # Orders (COD/Pickup), status timeline, admin KPI stats
│   ├── init_mysql.sql   # Creates food_and_cart_db database in MySQL
│   ├── .env.example     # Environment variable template
│   └── requirements.txt
└── frontend/
    ├── public/images/   # Studio-quality local food, restaurant & product visuals
    └── src/
        ├── components/  # Navbar, Footer, ProductCard, RestaurantCard, ProtectedRoute
        ├── context/     # AuthContext, CartContext, ToastContext
        ├── pages/       # Home, Products, Restaurants, RestaurantMenu, ProductDetails,
        │                # Cart, Checkout, MyOrders, Login, Register
        ├── admin/       # AdminDashboard, ManageProducts, ManageRestaurants,
        │                # ManageCategories, ManageOrders, ManageUsers
        ├── services/    # Axios API client & endpoint services
        └── styles/      # Vibrant design tokens & Tailwind CSS theme
```

---

## Setup Instructions

### 1. MySQL Database Setup

Create the database using MySQL Workbench or the MySQL CLI:

```powershell
& "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p < backend\init_mysql.sql
```

Then copy `backend\.env.example` to `backend\.env` and enter your MySQL password:

```env
DB_ENGINE=mysql
DB_NAME=food_and_cart_db
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_HOST=127.0.0.1
DB_PORT=3306
```

### 2. Backend (Django)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py makemigrations accounts categories products cart orders
python manage.py migrate
python manage.py seed_data
python manage.py runserver
```

Backend API runs at `http://127.0.0.1:8000/api/` (health check: `/api/health/`).
Django's built-in admin panel is at `http://127.0.0.1:8000/django-admin/`.

### 3. Frontend (React + Vite)

Open a new terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

---

## Key API Endpoints

| Area | Endpoints |
|------|-----------|
| **Auth** | `POST /api/auth/register/`, `POST /api/auth/login/`, `POST /api/auth/logout/`, `GET/PATCH /api/auth/me/`, `GET/PATCH/DELETE /api/auth/users/` (admin) |
| **Categories** | `GET/POST /api/categories/`, `GET/PATCH/DELETE /api/categories/<id>/` |
| **Restaurants** | `GET/POST /api/restaurants/`, `GET/PATCH/DELETE /api/restaurants/<id>/`, `GET /api/restaurants/<id>/menu/` |
| **Products & Dishes** | `GET/POST /api/products/`, `GET/PATCH/DELETE /api/products/<id>/` (supports `?type=`, `?category=`, `?restaurant=`, `?veg=`, `?search=`, `?sort=`) |
| **Cart** | `GET /api/cart/`, `POST /api/cart/items/`, `PATCH/DELETE /api/cart/items/<id>/`, `POST /api/cart/clear/`, `POST /api/cart/sync/` |
| **Orders** | `GET/POST /api/orders/`, `GET/PATCH/DELETE /api/orders/<id>/`, `POST /api/orders/<id>/cancel/`, `GET /api/orders/admin/stats/` |
