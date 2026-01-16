<template>
  <div class="container container-narrow">
    <h1>{{ isEdit ? 'Edit Recipe' : 'Create Recipe' }}</h1>

    <div v-if="loading" class="loading">Loading...</div>
    <form v-else @submit.prevent="handleSubmit" class="card">
      <div v-if="error" class="error">{{ error }}</div>

      <div class="form-group">
        <label class="form-label" for="name">Recipe Name *</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          class="form-input"
          required
          placeholder="e.g., Chocolate Cake"
        />
      </div>

      <div class="grid grid-2">
        <div class="form-group">
          <label class="form-label" for="servings">Servings *</label>
          <input
            id="servings"
            v-model.number="form.servings"
            type="number"
            class="form-input"
            required
            min="1"
            placeholder="4"
          />
        </div>

        <div class="form-group">
          <label class="form-label" for="serving_size">Serving Size *</label>
          <input
            id="serving_size"
            v-model="form.serving_size"
            type="text"
            class="form-input"
            required
            placeholder="e.g., 1 slice"
          />
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="category">Category *</label>
        <input
          id="category"
          v-model="form.category"
          type="text"
          class="form-input"
          required
          placeholder="e.g., Dessert, Main Course"
        />
      </div>

      <div class="form-group">
        <label class="form-label">Ingredients *</label>
        <div v-for="(ingredient, index) in form.measured_ingredients" :key="index" class="ingredient-row">
          <select v-model="ingredient.ingredient_id" class="form-select" required>
            <option value="">Select Ingredient</option>
            <option v-for="ing in ingredients" :key="ing.id" :value="ing.id">
              {{ ing.name }}
            </option>
          </select>
          <input
            v-model.number="ingredient.amount"
            type="number"
            step="0.01"
            class="form-input"
            required
            placeholder="Amount"
            min="0"
          />
          <input
            v-model="ingredient.unit"
            type="text"
            class="form-input"
            required
            placeholder="Unit (e.g., cups, grams)"
          />
          <input
            v-model="ingredient.preparation"
            type="text"
            class="form-input"
            placeholder="Preparation (optional, e.g., Diced, Shaved)"
          />
          <button type="button" @click="removeIngredient(index)" class="btn btn-danger btn-small">
            Remove
          </button>
        </div>
        <button type="button" @click="addIngredient" class="btn btn-outline btn-small mt-1">
          ➕ Add Ingredient
        </button>
      </div>

      <div class="form-group">
        <label class="form-label" for="method">Method / Instructions *</label>
        <textarea
          id="method"
          v-model="form.method"
          class="form-textarea"
          required
          placeholder="Step-by-step instructions..."
          rows="8"
        ></textarea>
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
        <button type="submit" class="btn btn-primary" :disabled="submitting">
          {{ submitting ? 'Saving...' : (isEdit ? 'Update Recipe' : 'Create Recipe') }}
        </button>
        <router-link to="/recipes" class="btn btn-outline">
          Cancel
        </router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { recipesAPI, ingredientsAPI } from '../services/api'

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => !!route.params.id)

const form = reactive({
  name: '',
  servings: 1,
  serving_size: '',
  method: '',
  category: '',
  notes: '',
  measured_ingredients: [{ ingredient_id: null, amount: null, unit: '', preparation: '' }]
})

const ingredients = ref([])
const loading = ref(true)
const submitting = ref(false)
const error = ref(null)

const fetchIngredients = async () => {
  try {
    const response = await ingredientsAPI.getAll()
    ingredients.value = response.data
  } catch (err) {
    error.value = 'Failed to load ingredients'
  }
}

const fetchRecipe = async () => {
  if (!isEdit.value) {
    loading.value = false
    return
  }

  loading.value = true
  try {
    const response = await recipesAPI.getById(route.params.id)
    const recipe = response.data
    form.name = recipe.name
    form.servings = recipe.servings
    form.serving_size = recipe.serving_size
    form.method = recipe.method
    form.category = recipe.category
    form.notes = recipe.notes || ''
    form.measured_ingredients = recipe.measured_ingredients.map(mi => ({
      ingredient_id: mi.ingredient.id,
      amount: mi.amount,
      unit: mi.unit,
      preparation: mi.preparation || ''
    }))
  } catch (err) {
    error.value = err.response?.data?.detail || 'Failed to load recipe'
  } finally {
    loading.value = false
  }
}

const addIngredient = () => {
  form.measured_ingredients.push({ ingredient_id: null, amount: null, unit: '', preparation: '' })
}

const removeIngredient = (index) => {
  if (form.measured_ingredients.length > 1) {
    form.measured_ingredients.splice(index, 1)
  }
}

const handleSubmit = async () => {
  submitting.value = true
  error.value = null

  try {
    // Prepare form data - convert empty preparation strings to null
    const formData = {
      ...form,
      measured_ingredients: form.measured_ingredients.map(mi => ({
        ...mi,
        preparation: mi.preparation?.trim() || null
      }))
    }

    if (isEdit.value) {
      await recipesAPI.update(route.params.id, formData)
    } else {
      await recipesAPI.create(formData)
    }
    router.push('/recipes')
  } catch (err) {
    error.value = err.response?.data?.detail || 'Failed to save recipe'
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  await fetchIngredients()
  await fetchRecipe()
})
</script>

<style scoped>
.ingredient-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr auto;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  align-items: start;
}

@media (max-width: 768px) {
  .ingredient-row {
    grid-template-columns: 1fr;
  }

  .grid-2 {
    grid-template-columns: 1fr;
  }

  .flex {
    flex-direction: column;
  }

  .btn {
    width: 100%;
  }
}
</style>
