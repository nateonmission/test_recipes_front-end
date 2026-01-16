<template>
  <div class="container container-narrow">
    <h1>{{ isEdit ? 'Edit Meal' : 'Create Meal' }}</h1>

    <div v-if="loading" class="loading">Loading...</div>
    <form v-else @submit.prevent="handleSubmit" class="card">
      <div v-if="error" class="error">{{ error }}</div>

      <div class="form-group">
        <label class="form-label" for="name">Meal Name *</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          class="form-input"
          required
          placeholder="e.g., Christmas Dinner"
        />
      </div>

      <div class="form-group">
        <label class="form-label" for="time_of_year">Time of Year *</label>
        <input
          id="time_of_year"
          v-model="form.time_of_year"
          type="text"
          class="form-input"
          required
          placeholder="e.g., Winter, Christmas, Summer, etc."
        />
      </div>

      <div class="form-group">
        <label class="form-label" for="description">Description *</label>
        <textarea
          id="description"
          v-model="form.description"
          class="form-textarea"
          required
          placeholder="Describe this meal or holiday..."
          rows="4"
        ></textarea>
      </div>

      <div class="form-group">
        <label class="form-label">Recipes *</label>
        <div v-if="availableRecipes.length === 0" class="text-gray mb-2">
          No recipes available. <router-link to="/recipes/create" class="text-primary">Create a recipe first</router-link>.
        </div>
        <div v-else>
          <div v-for="recipe in availableRecipes" :key="recipe.id" class="recipe-checkbox">
            <label>
              <input
                type="checkbox"
                :value="recipe.id"
                v-model="form.recipe_ids"
              />
              <span>{{ recipe.name }} ({{ recipe.category }})</span>
            </label>
          </div>
        </div>
        <div v-if="form.recipe_ids.length === 0" class="form-error">
          Please select at least one recipe
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="notes">Notes (Optional)</label>
        <textarea
          id="notes"
          v-model="form.notes"
          class="form-textarea"
          placeholder="Additional notes or tips..."
          rows="4"
        ></textarea>
      </div>

      <div class="flex gap-2">
        <button type="submit" class="btn btn-primary" :disabled="submitting || form.recipe_ids.length === 0">
          {{ submitting ? 'Saving...' : (isEdit ? 'Update Meal' : 'Create Meal') }}
        </button>
        <router-link to="/meals" class="btn btn-outline">
          Cancel
        </router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { mealsAPI, recipesAPI } from '../services/api'

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => !!route.params.id)

const form = reactive({
  name: '',
  time_of_year: '',
  description: '',
  notes: '',
  recipe_ids: []
})

const availableRecipes = ref([])
const loading = ref(true)
const submitting = ref(false)
const error = ref(null)

const fetchRecipes = async () => {
  try {
    const response = await recipesAPI.getAll()
    availableRecipes.value = response.data
  } catch (err) {
    error.value = 'Failed to load recipes'
  }
}

const fetchMeal = async () => {
  if (!isEdit.value) {
    loading.value = false
    return
  }

  loading.value = true
  try {
    const response = await mealsAPI.getById(route.params.id)
    const meal = response.data
    form.name = meal.name
    form.time_of_year = meal.time_of_year
    form.description = meal.description
    form.notes = meal.notes || ''
    form.recipe_ids = meal.recipes.map(r => r.id)
  } catch (err) {
    error.value = err.response?.data?.detail || 'Failed to load meal'
  } finally {
    loading.value = false
  }
}

const handleSubmit = async () => {
  if (form.recipe_ids.length === 0) {
    error.value = 'Please select at least one recipe'
    return
  }

  submitting.value = true
  error.value = null

  try {
    if (isEdit.value) {
      await mealsAPI.update(route.params.id, form)
    } else {
      await mealsAPI.create(form)
    }
    router.push('/meals')
  } catch (err) {
    error.value = err.response?.data?.detail || 'Failed to save meal'
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  await fetchRecipes()
  await fetchMeal()
})
</script>

<style scoped>
.recipe-checkbox {
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  background-color: var(--light);
  border-radius: 8px;
  border: 2px solid transparent;
  transition: all 0.2s ease;
}

.recipe-checkbox:hover {
  border-color: var(--primary-light);
}

.recipe-checkbox label {
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: 0.5rem;
}

.recipe-checkbox input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.recipe-checkbox input[type="checkbox"]:checked + span {
  font-weight: 500;
  color: var(--primary);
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
