# 📦 Laravel & React CRUD Web App

A complete beginner-friendly CRUD (Create, Read, Update, Delete) web application built with **Laravel 11** backend API and **React 18** frontend, using **Node.js v20**.

## 🚀 Project Overview

This project demonstrates:
- **Backend**: RESTful API built with Laravel
- **Frontend**: Interactive React components with Vite
- **Database**: SQLite with Eloquent ORM
- **CRUD Operations**: Complete product management system
- **Styling**: Modern CSS with gradient design

## 📁 Project Structure

```
e-commerce-laravel/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       └── ProductController.php      # API endpoints for products
│   └── Models/
│       └── Product.php                     # Product model with relationships
├── database/
│   ├── factories/
│   │   └── ProductFactory.php              # Factory for generating test data
│   ├── migrations/
│   │   └── 2024_05_16_000000_create_products_table.php
│   └── seeders/
│       └── DatabaseSeeder.php              # Seeds sample products
├── resources/
│   ├── js/
│   │   ├── App.jsx                         # Main React component
│   │   ├── main.jsx                        # React entry point
│   │   └── components/
│   │       ├── ProductList.jsx             # Display products
│   │       └── ProductForm.jsx             # Form for create/edit
│   ├── css/
│   │   ├── app.css                         # Global styles
│   │   ├── ProductList.css                 # Products grid styles
│   │   └── ProductForm.css                 # Form modal styles
│   └── views/
│       └── welcome.blade.php               # Main blade template
├── routes/
│   ├── api.php                             # API routes (products)
│   └── web.php                             # Web routes
├── vite.config.js                          # Vite + React configuration
├── package.json                            # NPM dependencies
├── composer.json                           # PHP dependencies
└── README.md                               # This file
```

## 🛠️ Prerequisites

- **Node.js v20** (using NVM)
- **PHP 8.2+** (included with Laravel)
- **Composer** (PHP package manager)
- **Git** (optional, for version control)

## 📦 Installation & Setup

### Step 1: Install Node.js v20

```bash
nvm install 20
nvm use 20
node --version  # Should show v20.x.x
```

### Step 2: Navigate to Project

```bash
cd /Users/wpdeveloper/Desktop/laravel-project/e-commerce-laravel
```

### Step 3: Install PHP Dependencies

```bash
composer install
```

### Step 4: Install NPM Dependencies

```bash
npm install
```

### Step 5: Setup Environment

```bash
cp .env.example .env
php artisan key:generate
```

### Step 6: Database Setup

```bash
php artisan migrate --seed
```

This creates the SQLite database and seeds 10 sample products.

## ▶️ Running the Application

You need **two terminal windows/tabs**:

### Terminal 1: Start Laravel Development Server

```bash
cd /Users/wpdeveloper/Desktop/laravel-project/e-commerce-laravel
php artisan serve
```

Server will run on: **http://localhost:8000**

### Terminal 2: Start Vite Development Server

```bash
cd /Users/wpdeveloper/Desktop/laravel-project/e-commerce-laravel
npm run dev
```

Vite will run on: **http://localhost:5173**

### Access the App

Open your browser and go to: **http://localhost:5173**

## 📝 API Endpoints

All endpoints return JSON responses.

### Get All Products
```
GET /api/products
Response: { success: true, data: [...] }
```

### Get Single Product
```
GET /api/products/{id}
Response: { success: true, data: {...} }
```

### Create Product
```
POST /api/products
Body: {
  "name": "Product Name",
  "description": "Description",
  "price": 99.99,
  "stock": 10,
  "category": "Category Name",
  "image": "https://url.jpg"
}
Response: { success: true, data: {...} }
```

### Update Product
```
PUT /api/products/{id}
Body: { ...fields to update }
Response: { success: true, data: {...} }
```

### Delete Product
```
DELETE /api/products/{id}
Response: { success: true, message: "Product deleted successfully" }
```

## 🎨 Frontend Components

### App.jsx
Main component that:
- Manages state for products, loading, and errors
- Fetches data from API
- Handles CRUD operations
- Renders ProductList and ProductForm

### ProductList.jsx
- Displays products in a responsive grid
- Shows product details (name, price, stock, category)
- Edit and Delete buttons
- Empty state when no products

### ProductForm.jsx
- Modal form for creating/editing products
- Form validation
- Error messages for invalid inputs
- Supports both create and edit modes

## 🗄️ Database Schema

### Products Table

| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT | Primary Key |
| name | VARCHAR | Product name |
| description | TEXT | Product description |
| price | DECIMAL(10,2) | Product price |
| stock | INTEGER | Stock quantity |
| category | VARCHAR | Product category |
| image | VARCHAR | Image URL (nullable) |
| created_at | TIMESTAMP | Created date |
| updated_at | TIMESTAMP | Updated date |

## 🔧 Backend (Laravel)

### Product Model (`app/Models/Product.php`)
- Uses `HasFactory` trait for testing
- Fillable attributes defined
- Decimal casting for price
- DateTime casting for timestamps

### ProductController (`app/Http/Controllers/ProductController.php`)
- `index()` - List all products
- `store()` - Create new product
- `show()` - Get single product
- `update()` - Update product
- `destroy()` - Delete product
- Error handling with try-catch
- Validation with custom error messages

## 📚 Learning Resources

### For Beginners:

**Laravel Concepts:**
- Models & Eloquent ORM
- Controllers & Routing
- API Routes & JSON Responses
- Database Migrations
- Request Validation
- Error Handling

**React Concepts:**
- Functional Components with Hooks
- useState for state management
- useEffect for side effects
- Axios for API calls
- Form handling & validation
- Conditional rendering

**Frontend:**
- CSS Grid for responsive layout
- CSS Flexbox for component alignment
- Animations & transitions
- Modal dialogs
- Form validation

## 🧪 Testing the App

### Test with cURL

```bash
# Get all products
curl http://localhost:8000/api/products

# Create a product
curl -X POST http://localhost:8000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "description": "A test product",
    "price": 29.99,
    "stock": 50,
    "category": "Electronics"
  }'

# Update a product
curl -X PUT http://localhost:8000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"price": 39.99}'

# Delete a product
curl -X DELETE http://localhost:8000/api/products/1
```

## 🐛 Troubleshooting

### Issue: CORS Error
**Solution:** Laravel is serving on `http://localhost:8000`, make sure React is making requests to this URL.

### Issue: Database not found
**Solution:** Run `php artisan migrate --seed`

### Issue: Products not loading
- Check browser console for errors
- Ensure Laravel server is running on port 8000
- Check Network tab to see API requests

### Issue: Port already in use
**For port 8000:**
```bash
php artisan serve --port=8001
```

**For port 5173:**
```bash
npm run dev -- --port 5174
```

## 📦 npm Scripts

```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🎓 Next Steps

After mastering this CRUD app, learn:

1. **Authentication**: Add login/register system
2. **Authorization**: Restrict access with permissions
3. **Relations**: Add users to products (one-to-many)
4. **Validation**: Advanced form validation
5. **API Documentation**: Generate API docs
6. **Testing**: Unit and feature tests
7. **Deployment**: Deploy to hosting platform

## 📝 Notes for Beginners

- **Blade Templates**: Used for server-side rendering, we're using React instead
- **Artisan Commands**: `php artisan` is Laravel's command-line tool
- **Migrations**: Think of them as version control for your database
- **Eloquent ORM**: Makes database queries feel like working with PHP objects
- **RESTful API**: Uses HTTP methods (GET, POST, PUT, DELETE) for operations
- **React Hooks**: Modern way to use state and lifecycle in functional components
- **Axios**: Popular HTTP client for making API requests

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📄 License

This project is open source.

---

**Happy Coding! 🎉**

Built with ❤️ using Laravel & React
