<template>
  <div class="container container-narrow">
    <div v-if="loading" class="loading">Loading recipe...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="recipe">
      <div class="flex-between mb-3">
        <div>
          <h1>{{ recipe.name }}</h1>
          <span class="badge">{{ recipe.category }}</span>
        </div>
        <div class="flex gap-1">
          <router-link :to="`/recipes/${recipe.id}/edit`" class="btn btn-primary">
            Edit
          </router-link>
          <router-link to="/recipes" class="btn btn-outline">
            Back
          </router-link>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>Recipe Details</h3>
        </div>
        <div class="card-body">
          <p><strong>Servings:</strong> {{ recipe.servings }} ({{ recipe.serving_size }})</p>
          <p v-if="recipe.notes"><strong>Notes:</strong> {{ recipe.notes }}</p>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>Ingredients</h3>
        </div>
        <div class="card-body">
          <ul class="ingredient-list">
            <li v-for="mi in recipe.measured_ingredients" :key="mi.id">
              <strong>{{ mi.amount }} {{ mi.unit }}</strong> {{ mi.ingredient.name }}
              <span v-if="mi.preparation" class="preparation-badge">{{ mi.preparation }}</span>
            </li>
            <li v-if="recipe.measured_ingredients.length === 0" class="text-gray">
              No ingredients added yet.
            </li>
          </ul>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>Method</h3>
        </div>
        <div class="card-body">
          <div class="method-text">{{ recipe.method }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { recipesAPI } from '../services/api'

const route = useRoute()
const recipe = ref(null)
const loading = ref(true)
const error = ref(null)

const fetchRecipe = async () => {
  loading.value = true
  error.value = null
  try {
    const response = await recipesAPI.getById(route.params.id)
    recipe.value = response.data
  } catch (err) {
    error.value = err.response?.data?.detail || 'Failed to load recipe'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchRecipe()
})
</script>

<style scoped>
.ingredient-list {
  list-style: none;
  padding: 0;
}

.ingredient-list li {
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--light);
}

.ingredient-list li:last-child {
  border-bottom: none;
}

.preparation-badge {
  display: inline-block;
  margin-left: 0.5rem;
  padding: 0.25rem 0.5rem;
  background-color: var(--accent-light);
  color: var(--white);
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
}

.method-text {
  white-space: pre-wrap;
  line-height: 1.8;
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

  .flex {
    width: 100%;
  }

  .btn {
    flex: 1;
  }
}
</style>
