<template>
  <div class="container">
    <div class="flex-between mb-3">
      <h1>Recipes</h1>
      <router-link to="/recipes/create" class="btn btn-primary">
        ➕ Create Recipe
      </router-link>
    </div>

    <div v-if="loading" class="loading">Loading recipes...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="recipes.length === 0" class="card text-center">
      <p class="text-gray">No recipes found. Create your first recipe!</p>
      <router-link to="/recipes/create" class="btn btn-primary mt-2">
        Create Recipe
      </router-link>
    </div>
    <div v-else class="grid grid-2">
      <div v-for="recipe in recipes" :key="recipe.id" class="card card-link">
        <div class="card-header">
          <h3 class="card-title">{{ recipe.name }}</h3>
          <span class="badge">{{ recipe.category }}</span>
        </div>
        <div class="card-body">
          <p><strong>Servings:</strong> {{ recipe.servings }} ({{ recipe.serving_size }})</p>
          <p><strong>Ingredients:</strong> {{ recipe.measured_ingredients.length }} items</p>
          <p v-if="recipe.notes" class="text-gray mt-1">{{ truncate(recipe.notes, 100) }}</p>
        </div>
        <div class="card-actions">
          <router-link :to="`/recipes/${recipe.id}`" class="btn btn-primary btn-small">
            View
          </router-link>
          <router-link :to="`/recipes/${recipe.id}/edit`" class="btn btn-outline btn-small">
            Edit
          </router-link>
          <button @click="deleteRecipe(recipe.id)" class="btn btn-danger btn-small">
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { recipesAPI } from '../services/api'

const recipes = ref([])
const loading = ref(true)
const error = ref(null)

const fetchRecipes = async () => {
  loading.value = true
  error.value = null
  try {
    const response = await recipesAPI.getAll()
    recipes.value = response.data
  } catch (err) {
    error.value = err.response?.data?.detail || 'Failed to load recipes'
  } finally {
    loading.value = false
  }
}

const deleteRecipe = async (id) => {
  if (!confirm('Are you sure you want to delete this recipe?')) return
  
  try {
    await recipesAPI.delete(id)
    recipes.value = recipes.value.filter(r => r.id !== id)
  } catch (err) {
    alert(err.response?.data?.detail || 'Failed to delete recipe')
  }
}

const truncate = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

onMounted(() => {
  fetchRecipes()
})
</script>

<style scoped>
.card-link {
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
}

.card-actions {
  margin-top: auto;
  padding-top: 1rem;
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: var(--primary-light);
  color: var(--white);
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 500;
  margin-left: 0.5rem;
}

@media (max-width: 768px) {
  .flex-between {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .btn {
    width: 100%;
  }

  .card-actions {
    flex-direction: column;
  }

  .card-actions .btn {
    width: 100%;
  }
}
</style>
