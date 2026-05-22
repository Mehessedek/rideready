<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

import useAuth from '../composables/useAuth.js'

const router = useRouter()
const auth = useAuth()

const form = reactive({
  login: '',
  password: '',
  error: ''
})

function loginAdmin() {
  form.error = ''

  if (!form.login.trim()) {
    form.error = 'Введите логин администратора'
    return
  }

  if (!form.password.trim()) {
    form.error = 'Введите пароль'
    return
  }

  const error = auth.adminLogin(
    form.login,
    form.password
  )

  if (error) {
    form.error = error
    return
  }

  router.push({ name: 'admin' })
}
</script>

<template>
  <section class="auth-page">
    <div class="form-card auth-card">
      <p class="page-label">
        RIDEREADY
      </p>

      <h1>
        Вход администратора
      </h1>

      <input
        v-model="form.login"
        placeholder="Логин администратора"
      >

      <input
        v-model="form.password"
        type="password"
        placeholder="Пароль"
      >

      <p
        v-if="form.error"
        class="error"
      >
        {{ form.error }}
      </p>

      <button
        class="card-btn"
        @click="loginAdmin"
      >
        Войти как администратор
      </button>

      <RouterLink
        class="secondary-btn"
        :to="{ name: 'login' }"
      >
        Назад
      </RouterLink>
    </div>
  </section>
</template>