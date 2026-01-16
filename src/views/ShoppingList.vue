<template>
  <div class="container container-narrow">
    <div v-if="loading" class="loading">Loading shopping list...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="shoppingList">
      <div class="flex-between mb-3">
        <div>
          <h1>🛒 Shopping List</h1>
          <p class="text-gray mt-1">{{ shoppingList.meal_name }}</p>
        </div>
        <router-link :to="`/meals/${shoppingList.meal_id}`" class="btn btn-outline">
          Back to Meal
        </router-link>
      </div>

      <div v-if="shoppingList.items.length === 0" class="card text-center">
        <p class="text-gray">No ingredients found in this meal's recipes.</p>
      </div>
      <div v-else class="card">
        <div class="card-header">
          <h3>Ingredients ({{ shoppingList.items.length }})</h3>
        </div>
        <div class="card-body">
          <ul class="shopping-list">
            <li v-for="item in shoppingList.items" :key="item.ingredient_id" class="shopping-item">
              <div class="shopping-item-main">
                <span class="shopping-item-name">{{ item.ingredient_name }}</span>
                <span class="shopping-item-amount">
                  <strong>{{ item.total_amount }} {{ item.unit }}</strong>
                </span>
              </div>
              <div v-if="item.preparations && item.preparations.length > 0" class="shopping-item-preparations">
                <span class="preparations-label">Preparations:</span>
                <span
                  v-for="(prep, index) in item.preparations"
                  :key="index"
                  class="preparation-tag"
                >
                  {{ prep }}
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div class="card mt-3">
        <div class="card-body text-center">
          <button @click="printList" class="btn btn-primary">
            🖨️ Print List
          </button>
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
const shoppingList = ref(null)
const loading = ref(true)
const error = ref(null)

const fetchShoppingList = async () => {
  loading.value = true
  error.value = null
  try {
    const response = await mealsAPI.getShoppingList(route.params.id)
    shoppingList.value = response.data
  } catch (err) {
    error.value = err.response?.data?.detail || 'Failed to load shopping list'
  } finally {
    loading.value = false
  }
}

const printList = () => {
  window.print()
}

onMounted(() => {
  fetchShoppingList()
})
</script>

<style scoped>
.shopping-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.shopping-item {
  padding: 1rem;
  margin-bottom: 0.75rem;
  background-color: var(--light);
  border-radius: 8px;
  border-left: 4px solid var(--primary);
}

.shopping-item-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.shopping-item-name {
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--dark);
}

.shopping-item-amount {
  font-size: 1rem;
  color: var(--primary);
}

.shopping-item-preparations {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid #E0E0E0;
}

.preparations-label {
  font-size: 0.875rem;
  color: var(--gray);
  font-weight: 500;
}

.preparation-tag {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: var(--accent-light);
  color: var(--white);
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 500;
}

@media print {
  .btn,
  .flex-between {
    display: none;
  }

  .shopping-item {
    page-break-inside: avoid;
    border-left: 2px solid var(--primary);
  }
}

@media (max-width: 768px) {
  .flex-between {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .shopping-item-main {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .btn {
    width: 100%;
  }
}
</style>
