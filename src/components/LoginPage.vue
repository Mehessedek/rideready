<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import useAuth from '../composables/useAuth.js'

const router = useRouter()
const auth = useAuth()

const form = reactive({
  loginOrEmail: '',
  password: '',
  error: ''
})

function loginUser() {
  form.error = ''

  if (!form.loginOrEmail.trim()) {
    form.error = 'Введите логин или почту'
    return
  }

  if (!form.password.trim()) {
    form.error = 'Введите пароль'
    return
  }

  const error = auth.login(
    form.loginOrEmail,
    form.password
  )

  if (error) {
    form.error = error
    return
  }

  router.push({ name: 'catalog' })
}
</script>

<template>
  <section class="auth-page">
    <h1>Вход в аккаунт</h1>

    <div class="form-card">
      <input
        v-model="form.loginOrEmail"
        placeholder="Логин или почта"
      >

      <input
        v-model="form.password"
        type="password"
        placeholder="Пароль"
      >

      <p v-if="form.error" class="error">
        {{ form.error }}
      </p>

      <button
        class="card-btn"
        @click="loginUser"
      >
        Войти
      </button>

      <RouterLink
        class="secondary-btn"
        :to="{ name: 'register' }"
      >
        Зарегистрироваться
      </RouterLink>

      <RouterLink
        class="secondary-btn"
        :to="{ name: 'admin-login' }"
      >
        Войти как админ
      </RouterLink>
    </div>
  </section>
</template>