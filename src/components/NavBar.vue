<template>
  <nav class="navbar">
    <div class="navbar-container">
      <router-link to="/" class="navbar-brand">
        <h2>🍳 Recipes & Meals</h2>
      </router-link>
      <button class="navbar-toggle" @click="toggleMenu" :aria-expanded="menuOpen">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <ul class="navbar-menu" :class="{ 'navbar-menu-open': menuOpen }">
        <li><router-link to="/" @click="closeMenu">Home</router-link></li>
        <li><router-link to="/recipes" @click="closeMenu">Recipes</router-link></li>
        <li><router-link to="/meals" @click="closeMenu">Meals</router-link></li>
        <li><router-link to="/ingredients" @click="closeMenu">Ingredients</router-link></li>
        <li><button @click="handleLogout" class="btn btn-outline btn-small">Logout</button></li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../store/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const menuOpen = ref(false)

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
}

const closeMenu = () => {
  menuOpen.value = false
}

const handleLogout = () => {
  authStore.logout()
  closeMenu()
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-color: var(--primary);
  color: var(--white);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  height: 64px;
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-brand {
  text-decoration: none;
  color: var(--white);
}

.navbar-brand h2 {
  margin: 0;
  font-size: 1.5rem;
  color: var(--white);
}

.navbar-menu {
  display: flex;
  list-style: none;
  gap: 1.5rem;
  align-items: center;
  margin: 0;
  padding: 0;
}

.navbar-menu a {
  color: var(--white);
  text-decoration: none;
  font-weight: 500;
  transition: opacity 0.3s ease;
  padding: 0.5rem 0;
}

.navbar-menu a:hover,
.navbar-menu a.router-link-active {
  opacity: 0.8;
  border-bottom: 2px solid var(--white);
}

.navbar-toggle {
  display: none;
  flex-direction: column;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  gap: 4px;
}

.navbar-toggle span {
  width: 25px;
  height: 3px;
  background-color: var(--white);
  transition: all 0.3s ease;
}

@media (max-width: 768px) {
  .navbar-toggle {
    display: flex;
  }

  .navbar-menu {
    position: absolute;
    top: 64px;
    left: 0;
    right: 0;
    background-color: var(--primary-dark);
    flex-direction: column;
    align-items: stretch;
    padding: 1rem;
    gap: 0;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
  }

  .navbar-menu-open {
    max-height: 400px;
  }

  .navbar-menu li {
    padding: 0.75rem 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .navbar-menu a {
    display: block;
    width: 100%;
  }
}
</style>
