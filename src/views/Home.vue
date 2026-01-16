<template>
  <div class="container">
    <div class="hero">
      <h1 class="text-center text-primary">Welcome to Recipes & Meals</h1>
      <p class="text-center text-gray mt-2">
        Manage your recipes, plan your meals, and organize your ingredients
      </p>
    </div>

    <div class="grid grid-3 mt-3">
      <router-link to="/recipes" class="card card-link">
        <div class="card-header">
          <h3 class="card-title">📝 Recipes</h3>
        </div>
        <div class="card-body">
          <p>Create and manage your favorite recipes with ingredients and instructions.</p>
        </div>
      </router-link>

      <router-link to="/meals" class="card card-link">
        <div class="card-header">
          <h3 class="card-title">🍽️ Meals</h3>
        </div>
        <div class="card-body">
          <p>Plan your meals and holidays by combining multiple recipes.</p>
        </div>
      </router-link>

      <router-link to="/ingredients" class="card card-link">
        <div class="card-header">
          <h3 class="card-title">🥘 Ingredients</h3>
        </div>
        <div class="card-body">
          <p>Manage your ingredient library for use in recipes.</p>
        </div>
      </router-link>
    </div>

    <div class="mt-3">
      <div class="flex-between mb-2">
        <h2>Quick Actions</h2>
      </div>
      <div class="flex gap-2" style="flex-wrap: wrap;">
        <router-link to="/recipes/create" class="btn btn-primary">
          ➕ Create Recipe
        </router-link>
        <router-link to="/meals/create" class="btn btn-accent">
          ➕ Create Meal
        </router-link>
        <router-link to="/ingredients" class="btn btn-outline">
          ➕ Add Ingredient
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.hero {
  padding: 2rem 0;
  margin-bottom: 2rem;
}

.card-link {
  text-decoration: none;
  color: inherit;
  display: block;
}

.card-link:hover {
  text-decoration: none;
}

@media (max-width: 768px) {
  .flex {
    flex-direction: column;
  }

  .btn {
    width: 100%;
  }
}
</style>
