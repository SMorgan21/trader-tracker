# Trader Tracker - Project Setup Guide

## Tech Stack

- **Backend**: Laravel 12.x
- **Frontend**: React 18.x with Inertia.js
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Database**: SQLite (default)

## ✅ What's Already Set Up

The project has been fully configured with:
- ✅ Laravel 12 installed
- ✅ Laravel Breeze with React + Inertia.js
- ✅ All Composer dependencies installed
- ✅ All NPM dependencies installed
- ✅ Database migrated (SQLite)
- ✅ Authentication scaffolding (Login, Register, Password Reset, Profile Management)
- ✅ Tailwind CSS configured
- ✅ Vite configured for fast development
- ✅ Initial assets built

## 🚀 Running the Application

### Quick Start (Recommended)
Run both Laravel and Vite dev server together:
```bash
npm start
```

This will start:
- **Laravel** on http://localhost:8000
- **Vite** on http://localhost:5173 (auto-proxied)

### Alternative: Run Separately

**Terminal 1 - Laravel Backend:**
```bash
php artisan serve
```

**Terminal 2 - Vite Dev Server (for React hot reload):**
```bash
npm run dev
```

Then visit: http://localhost:8000

## 📁 Project Structure

```
trader-tracker/
├── app/                    # Laravel application code
│   ├── Http/Controllers/   # Controllers
│   ├── Models/             # Eloquent models
│   └── ...
├── resources/
│   ├── js/                 # React application
│   │   ├── Components/     # Reusable React components
│   │   ├── Layouts/        # Layout components
│   │   ├── Pages/          # Page components (Inertia pages)
│   │   │   ├── Auth/       # Authentication pages
│   │   │   ├── Profile/    # Profile management
│   │   │   ├── Dashboard.jsx
│   │   │   └── Welcome.jsx
│   │   ├── app.jsx         # React entry point
│   │   └── bootstrap.js    # Bootstrap JS
│   ├── css/                # Stylesheets
│   │   └── app.css         # Main CSS file
│   └── views/              # Blade templates (minimal with Inertia)
├── routes/
│   ├── web.php             # Web routes
│   ├── api.php             # API routes
│   ├── auth.php            # Authentication routes
│   └── console.php         # Console routes
├── database/
│   ├── migrations/         # Database migrations
│   └── database.sqlite     # SQLite database file
├── public/                 # Public assets
│   └── build/              # Compiled assets
└── tests/                  # Tests
```

## 🔧 Development Guide

### Creating New Pages

1. **Create a React component** in `resources/js/Pages/YourPage.jsx`:
```jsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function YourPage({ auth, data }) {
    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Your Page" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <h1>Your Page Content</h1>
                    <p>{data}</p>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
```

2. **Add a route** in `routes/web.php`:
```php
use Inertia\Inertia;

Route::get('/your-page', function () {
    return Inertia::render('YourPage', [
        'data' => 'Your data here'
    ]);
})->middleware('auth');
```

### Creating New Components

Create reusable components in `resources/js/Components/`:
```jsx
// resources/js/Components/YourComponent.jsx
export default function YourComponent({ children, ...props }) {
    return (
        <div {...props}>
            {children}
        </div>
    );
}
```

### Making API Calls

Use Inertia's built-in methods:
```jsx
import { router } from '@inertiajs/react';

// GET request
router.get('/your-endpoint');

// POST request
router.post('/your-endpoint', {
    data: 'your data'
});

// Or use the form helper
import { useForm } from '@inertiajs/react';

const { data, setData, post, processing, errors } = useForm({
    name: '',
    email: '',
});

const submit = (e) => {
    e.preventDefault();
    post('/your-endpoint');
};
```

## 🗄️ Database

### Current Setup
- Using SQLite (file: `database/database.sqlite`)
- Database already migrated with user tables

### Creating Migrations
```bash
php artisan make:migration create_your_table --create=your_table
php artisan migrate
```

### Creating Models
```bash
php artisan make:model YourModel -m  # With migration
php artisan make:model YourModel -mf # With migration and factory
```

### Switching to MySQL/PostgreSQL
Update `.env` file:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=trader_tracker
DB_USERNAME=root
DB_PASSWORD=your_password
```

Then run:
```bash
php artisan migrate:fresh
```

## 🎨 Styling with Tailwind

Tailwind CSS is already configured. Use utility classes in your React components:
```jsx
<div className="bg-white shadow-sm rounded-lg p-6">
    <h2 className="text-2xl font-bold text-gray-900">Title</h2>
    <p className="text-gray-600 mt-2">Content</p>
</div>
```

## 📦 Building for Production

```bash
# Build assets
npm run build

# Optimize Laravel
php artisan optimize
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## 🧪 Testing

```bash
# Run all tests
php artisan test

# Run specific test
php artisan test --filter YourTestName

# Run with coverage
php artisan test --coverage
```

## 🛠️ Useful Artisan Commands

```bash
# View all routes
php artisan route:list

# Create a controller
php artisan make:controller YourController

# Create a model with migration and factory
php artisan make:model YourModel -mf

# Create a request
php artisan make:request YourRequest

# Clear all caches
php artisan optimize:clear

# Tinker (Laravel REPL)
php artisan tinker
```

## 📚 Authentication Pages

The following authentication pages are already set up:

- `/login` - Login page
- `/register` - Registration page
- `/forgot-password` - Password reset request
- `/reset-password/{token}` - Password reset form
- `/verify-email` - Email verification notice
- `/confirm-password` - Password confirmation
- `/dashboard` - User dashboard (requires auth)
- `/profile` - User profile management (requires auth)

## 🌐 Environment Variables

Key environment variables in `.env`:
```env
APP_NAME=Laravel
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost

DB_CONNECTION=sqlite

SESSION_DRIVER=database
```

## 📖 Learn More

- [Laravel Documentation](https://laravel.com/docs)
- [React Documentation](https://react.dev)
- [Inertia.js Documentation](https://inertiajs.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev)

## 🚀 Next Steps

1. **Start the development servers**: `npm start`
2. **Visit**: http://localhost:8000
3. **Register an account** to see the authenticated features
4. **Start building your trader tracker features!**

Happy coding! 🎉
