# Recipes & Meals Frontend

A modern Vue.js front-end application for managing recipes, meals, and ingredients. Built with Vue 3, Vue Router, Pinia, and styled with a DodgerBlue color scheme.

## Features

- 🔐 User authentication (Login/Register)
- 📝 Full CRUD operations for Recipes
- 🍽️ Full CRUD operations for Meals/Holidays
- 🥘 Ingredient management
- 📱 Fully responsive design (mobile and desktop)
- 🎨 Modern UI with DodgerBlue theme

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- The backend API running on `http://localhost:8000`

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure API URL (optional):
   - The app defaults to `http://localhost:8000`
   - To change it, create a `.env` file:
   ```
   VITE_API_URL=http://your-api-url:port
   ```

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable components (NavBar, etc.)
├── views/           # Page components (Login, Recipes, Meals, etc.)
├── router/          # Vue Router configuration
├── store/           # Pinia stores (auth, etc.)
├── services/        # API service layer
├── App.vue          # Root component
├── main.js          # Application entry point
└── style.css        # Global styles and theme
```

## API Integration

The frontend communicates with the FastAPI backend at:
- Default: `http://localhost:8000`
- All API calls include authentication tokens automatically
- Unauthorized requests redirect to the login page

## Routes

- `/` - Home dashboard
- `/login` - User login
- `/register` - User registration
- `/recipes` - Recipe list
- `/recipes/create` - Create new recipe
- `/recipes/:id` - Recipe details
- `/recipes/:id/edit` - Edit recipe
- `/meals` - Meal list
- `/meals/create` - Create new meal
- `/meals/:id` - Meal details
- `/meals/:id/edit` - Edit meal
- `/ingredients` - Ingredient management

## Color Scheme

- Primary: DodgerBlue (#1E90FF)
- Accent: Orange (#FF6B35)
- Success: Green (#28A745)
- Danger: Red (#DC3545)

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge) - latest 2 versions.
