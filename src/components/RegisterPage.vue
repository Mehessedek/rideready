<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

import useAuth from '../composables/useAuth.js'

const router = useRouter()
const auth = useAuth()

const form = reactive({
  login: '',
  email: '',
  password: '',
  phone: '',
  error: ''
})

function registerUser() {
  form.error = ''

  if (!form.login.trim()) {
    form.error = 'Введите логин'
    return
  }

  if (form.login.length < 3) {
    form.error = 'Логин должен быть минимум 3 символа'
    return
  }

  if (!form.email.trim()) {
    form.error = 'Введите почту'
    return
  }

  if (!form.email.includes('@')) {
    form.error = 'Введите корректную почту'
    return
  }

  if (!form.password.trim()) {
    form.error = 'Введите пароль'
    return
  }

  if (form.password.length < 4) {
    form.error = 'Пароль должен быть минимум 4 символа'
    return
  }

  const error = auth.register({
    login: form.login,
    email: form.email,
    password: form.password,
    phone: form.phone
  })

  if (error) {
    form.error = error
    return
  }

  router.push({ name: 'catalog' })
}
</script>

<template>
  <section class="auth-page">
    <div class="form-card auth-card">
      <p class="page-label">
        RIDEREADY
      </p>

      <h1>
        Регистрация
      </h1>

      <input
        v-model="form.login"
        placeholder="Логин"
      >

      <input
        v-model="form.email"
        placeholder="Почта"
      >

      <input
        v-model="form.password"
        type="password"
        placeholder="Пароль"
      >

      <input
        v-model="form.phone"
        placeholder="Телефон (необязательно)"
      >

      <p
        v-if="form.error"
        class="error"
      >
        {{ form.error }}
      </p>

      <button
        class="card-btn"
        @click="registerUser"
      >
        Зарегистрироваться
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