# 🚀 Quick Start Guide

Get your Laravel + React CRUD app running in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js version (should be 20)
nvm use 20
node --version

# Check PHP version (should be 8.2+)
php --version
```

## One-Time Setup

```bash
cd /Users/wpdeveloper/Desktop/laravel-project/e-commerce-laravel

# Install dependencies
composer install
npm install

# Setup database
php artisan migrate --seed
```

## Run the App (Every Time)

### Terminal 1 - Laravel Server
```bash
cd /Users/wpdeveloper/Desktop/laravel-project/e-commerce-laravel
php artisan serve
```
✅ Running on http://localhost:8000

### Terminal 2 - React Dev Server
```bash
cd /Users/wpdeveloper/Desktop/laravel-project/e-commerce-laravel
npm run dev
```
✅ Running on http://localhost:5173

### Open Browser
👉 Go to http://localhost:5173

---

## What You Can Do

✅ **View Products** - See all products in a grid  
✅ **Create Product** - Click "Add New Product" button  
✅ **Edit Product** - Click "✏️ Edit" on any product  
✅ **Delete Product** - Click "🗑️ Delete" on any product  
✅ **Refresh** - Click "🔄 Refresh" to reload data  

---

## File Structure Quick Reference

```
App.jsx                 → Main logic & API calls
ProductList.jsx         → Display products
ProductForm.jsx         → Form for create/edit
ProductController.php   → API endpoints
Product.php             → Database model
```

---

## Common Commands

```bash
# Create new migration
php artisan make:migration migration_name

# Create new model
php artisan make:model ModelName

# Create new controller
php artisan make:controller ControllerName

# Seed database again
php artisan db:seed

# Check all routes
php artisan route:list

# Restart on changes
# (Vite auto-reloads, Laravel auto-reloads with 'serve')
```

---

## Project Structure Explained

### Backend (Laravel - PHP)
- **routes/api.php** - API endpoints
- **app/Http/Controllers/ProductController.php** - Business logic
- **app/Models/Product.php** - Database interaction
- **database/migrations/** - Database schema
- **database/seeders/** - Sample data

### Frontend (React - JavaScript)
- **resources/js/App.jsx** - Main component
- **resources/js/components/** - Reusable components
- **resources/css/** - Styling

### Configuration
- **vite.config.js** - Vite build configuration
- **composer.json** - PHP packages
- **package.json** - Node packages
- **.env** - Environment variables

---

## API Endpoints Summary

| Method | Endpoint | Action |
|--------|----------|--------|
| GET | /api/products | Get all products |
| POST | /api/products | Create product |
| GET | /api/products/{id} | Get single product |
| PUT | /api/products/{id} | Update product |
| DELETE | /api/products/{id} | Delete product |

---

## Debugging Tips

### Check API is working:
```bash
curl http://localhost:8000/api/products
```

### Check React app loads:
- Open http://localhost:5173
- Check browser console for errors (F12)

### Check database:
```bash
sqlite3 database/database.sqlite
SELECT * FROM products;
```

### Reset database:
```bash
php artisan migrate:fresh --seed
```

---

## Learn More

See **CRUD_GUIDE.md** for detailed documentation!

Happy coding! 🎉
