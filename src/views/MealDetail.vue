<template>
  <div class="container container-narrow">
    <div v-if="loading" class="loading">Loading meal...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="meal">
      <div class="flex-between mb-3">
        <div>
          <h1>{{ meal.name }}</h1>
          <span class="badge">{{ meal.time_of_year }}</span>
        </div>
        <div class="flex gap-1">
          <router-link :to="`/meals/${meal.id}/shopping-list`" class="btn btn-accent">
            🛒 Shopping List
          </router-link>
          <router-link :to="`/meals/${meal.id}/edit`" class="btn btn-primary">
            Edit
          </router-link>
          <router-link to="/meals" class="btn btn-outline">
            Back
          </router-link>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>Meal Description</h3>
        </div>
        <div class="card-body">
          <p>{{ meal.description }}</p>
          <p v-if="meal.notes" class="mt-2"><strong>Notes:</strong> {{ meal.notes }}</p>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>Recipes ({{ meal.recipes.length }})</h3>
        </div>
        <div class="card-body">
          <div v-if="meal.recipes.length === 0" class="text-gray">
            No recipes added to this meal yet.
          </div>
          <div v-else class="recipe-list">
            <div v-for="recipe in meal.recipes" :key="recipe.id" class="recipe-item">
              <router-link :to="`/recipes/${recipe.id}`" class="recipe-link">
                <h4>{{ recipe.name }}</h4>
                <p class="text-gray">{{ recipe.category }} • {{ recipe.servings }} servings</p>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { mealsAPI } from '../services/api'

const route = useRoute()
const meal = ref(null)
const loading = ref(true)
const error = ref(null)

const fetchMeal = async () => {
  loading.value = true
  error.value = null
  try {
    const response = await mealsAPI.getById(route.params.id)
    meal.value = response.data
  } catch (err) {
    error.value = err.response?.data?.detail || 'Failed to load meal'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchMeal()
})
</script>

<style scoped>
.badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: var(--accent);
  color: var(--white);
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 500;
  margin-left: 0.5rem;
}

.recipe-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.recipe-item {
  padding: 1rem;
  background-color: var(--light);
  border-radius: 8px;
  border-left: 4px solid var(--primary);
  transition: transform 0.2s ease;
}

.recipe-item:hover {
  transform: translateX(4px);
}

.recipe-link {
  text-decoration: none;
  color: inherit;
}

.recipe-link h4 {
  margin: 0 0 0.25rem 0;
  color: var(--primary);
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
