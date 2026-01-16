<template>
  <div class="container">
    <div class="flex-between mb-3">
      <h1>Meals</h1>
      <router-link to="/meals/create" class="btn btn-primary">
        ➕ Create Meal
      </router-link>
    </div>

    <div v-if="loading" class="loading">Loading meals...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="meals.length === 0" class="card text-center">
      <p class="text-gray">No meals found. Create your first meal!</p>
      <router-link to="/meals/create" class="btn btn-primary mt-2">
        Create Meal
      </router-link>
    </div>
    <div v-else class="grid grid-2">
      <div v-for="meal in meals" :key="meal.id" class="card card-link">
        <div class="card-header">
          <h3 class="card-title">{{ meal.name }}</h3>
          <span class="badge">{{ meal.time_of_year }}</span>
        </div>
        <div class="card-body">
          <p>{{ meal.description }}</p>
          <p class="mt-1"><strong>Recipes:</strong> {{ meal.recipes.length }} recipe(s)</p>
          <p v-if="meal.notes" class="text-gray mt-1">{{ truncate(meal.notes, 100) }}</p>
        </div>
        <div class="card-actions">
          <router-link :to="`/meals/${meal.id}`" class="btn btn-primary btn-small">
            View
          </router-link>
          <router-link :to="`/meals/${meal.id}/edit`" class="btn btn-outline btn-small">
            Edit
          </router-link>
          <button @click="deleteMeal(meal.id)" class="btn btn-danger btn-small">
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { mealsAPI } from '../services/api'

const meals = ref([])
const loading = ref(true)
const error = ref(null)

const fetchMeals = async () => {
  loading.value = true
  error.value = null
  try {
    const response = await mealsAPI.getAll()
    meals.value = response.data
  } catch (err) {
    error.value = err.response?.data?.detail || 'Failed to load meals'
  } finally {
    loading.value = false
  }
}

const deleteMeal = async (id) => {
  if (!confirm('Are you sure you want to delete this meal?')) return
  
  try {
    await mealsAPI.delete(id)
    meals.value = meals.value.filter(m => m.id !== id)
  } catch (err) {
    alert(err.response?.data?.detail || 'Failed to delete meal')
  }
}

const truncate = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

onMounted(() => {
  fetchMeals()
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
  background-color: var(--accent);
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
