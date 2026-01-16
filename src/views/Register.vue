<template>
  <div class="auth-container">
    <div class="auth-card">
      <h1 class="text-center text-primary">Register</h1>
      <form @submit.prevent="handleRegister" class="auth-form">
        <div v-if="error" class="error">{{ error }}</div>
        <div class="form-group">
          <label class="form-label" for="email">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            class="form-input"
            required
            placeholder="your@email.com"
          />
        </div>
        <div class="form-group">
          <label class="form-label" for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            class="form-input"
            required
            placeholder="Create a password"
            minlength="6"
          />
        </div>
        <div class="form-group">
          <label class="form-label" for="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            type="password"
            class="form-input"
            required
            placeholder="Confirm your password"
            minlength="6"
          />
        </div>
        <div v-if="passwordMismatch" class="error">Passwords do not match</div>
        <button type="submit" class="btn btn-primary" :disabled="loading || passwordMismatch">
          {{ loading ? 'Registering...' : 'Register' }}
        </button>
        <p class="text-center mt-2">
          Already have an account?
          <router-link to="/login" class="text-primary">Login here</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../store/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = computed(() => authStore.loading)
const error = computed(() => authStore.error)
const passwordMismatch = computed(() => {
  return password.value && confirmPassword.value && password.value !== confirmPassword.value
})

const handleRegister = async () => {
  if (passwordMismatch.value) return
  
  const success = await authStore.register(email.value, password.value)
  if (success) {
    router.push('/')
  }
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
}

.auth-card {
  background-color: var(--white);
  border-radius: 12px;
  padding: 2.5rem;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.auth-form {
  margin-top: 2rem;
}

.auth-form button {
  width: 100%;
  margin-top: 0.5rem;
}

.auth-form button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 480px) {
  .auth-card {
    padding: 1.5rem;
  }
}
</style>
