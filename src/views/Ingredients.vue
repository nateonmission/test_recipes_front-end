<template>
  <div class="container">
    <div class="flex-between mb-3">
      <h1>Ingredients</h1>
      <button @click="showAddForm = !showAddForm" class="btn btn-primary">
        ➕ Add Ingredient
      </button>
    </div>

    <div v-if="showAddForm" class="card mb-3">
      <h3>Add New Ingredient</h3>
      <form @submit.prevent="handleAddIngredient" class="mt-2">
        <div class="form-group">
          <label class="form-label" for="ingredient_name">Ingredient Name</label>
          <div class="flex gap-1">
            <input
              id="ingredient_name"
              v-model="newIngredientName"
              type="text"
              class="form-input"
              required
              placeholder="e.g., Flour, Sugar, Salt"
            />
            <button type="submit" class="btn btn-primary" :disabled="submitting">
              {{ submitting ? 'Adding...' : 'Add' }}
            </button>
            <button type="button" @click="cancelAdd" class="btn btn-outline">
              Cancel
            </button>
          </div>
          <div v-if="addError" class="form-error">{{ addError }}</div>
        </div>
      </form>
    </div>

    <div v-if="loading" class="loading">Loading ingredients...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="ingredients.length === 0" class="card text-center">
      <p class="text-gray">No ingredients found. Add your first ingredient!</p>
    </div>
    <div v-else>
      <div class="card">
        <div class="flex-between mb-2">
          <h3>All Ingredients ({{ ingredients.length }})</h3>
          <input
            v-model="searchQuery"
            type="text"
            class="form-input"
            style="max-width: 300px;"
            placeholder="Search ingredients..."
          />
        </div>
        <div class="ingredients-grid">
          <div
            v-for="ingredient in filteredIngredients"
            :key="ingredient.id"
            class="ingredient-card"
          >
            {{ ingredient.name }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ingredientsAPI } from '../services/api'

const ingredients = ref([])
const loading = ref(true)
const error = ref(null)
const showAddForm = ref(false)
const newIngredientName = ref('')
const submitting = ref(false)
const addError = ref(null)
const searchQuery = ref('')

const filteredIngredients = computed(() => {
  if (!searchQuery.value) return ingredients.value
  const query = searchQuery.value.toLowerCase()
  return ingredients.value.filter(ing => ing.name.toLowerCase().includes(query))
})

const fetchIngredients = async () => {
  loading.value = true
  error.value = null
  try {
    const response = await ingredientsAPI.getAll()
    ingredients.value = response.data.sort((a, b) => a.name.localeCompare(b.name))
  } catch (err) {
    error.value = err.response?.data?.detail || 'Failed to load ingredients'
  } finally {
    loading.value = false
  }
}

const handleAddIngredient = async () => {
  submitting.value = true
  addError.value = null

  try {
    await ingredientsAPI.create({ name: newIngredientName.value.trim() })
    newIngredientName.value = ''
    showAddForm.value = false
    await fetchIngredients()
  } catch (err) {
    addError.value = err.response?.data?.detail || 'Failed to add ingredient'
  } finally {
    submitting.value = false
  }
}

const cancelAdd = () => {
  showAddForm.value = false
  newIngredientName.value = ''
  addError.value = null
}

onMounted(() => {
  fetchIngredients()
})
</script>

<style scoped>
.ingredients-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.ingredient-card {
  background-color: var(--light);
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  font-weight: 500;
  border: 2px solid transparent;
  transition: all 0.2s ease;
}

.ingredient-card:hover {
  border-color: var(--primary);
  transform: translateY(-2px);
  box-shadow: 0 4px 8px var(--shadow);
}

@media (max-width: 768px) {
  .flex-between {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .flex {
    flex-direction: column;
  }

  .btn {
    width: 100%;
  }

  .form-input {
    max-width: 100% !important;
  }

  .ingredients-grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 0.75rem;
  }
}

@media (max-width: 480px) {
  .ingredients-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
