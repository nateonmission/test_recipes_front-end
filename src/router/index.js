import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/Login.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('../views/Register.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/',
      name: 'Home',
      component: () => import('../views/Home.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/recipes',
      name: 'Recipes',
      component: () => import('../views/Recipes.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/recipes/create',
      name: 'RecipeCreate',
      component: () => import('../views/RecipeForm.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/recipes/:id',
      name: 'RecipeDetail',
      component: () => import('../views/RecipeDetail.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/recipes/:id/edit',
      name: 'RecipeEdit',
      component: () => import('../views/RecipeForm.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/meals',
      name: 'Meals',
      component: () => import('../views/Meals.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/meals/create',
      name: 'MealCreate',
      component: () => import('../views/MealForm.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/meals/:id',
      name: 'MealDetail',
      component: () => import('../views/MealDetail.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/meals/:id/edit',
      name: 'MealEdit',
      component: () => import('../views/MealForm.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/meals/:id/shopping-list',
      name: 'ShoppingList',
      component: () => import('../views/ShoppingList.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/ingredients',
      name: 'Ingredients',
      component: () => import('../views/Ingredients.vue'),
      meta: { requiresAuth: true }
    }
  ]
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if (to.meta.requiresGuest && authStore.isAuthenticated) {
    next('/')
  } else {
    next()
  }
})

export default router
