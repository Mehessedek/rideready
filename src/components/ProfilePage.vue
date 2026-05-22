<script setup>
import { reactive } from 'vue'
import useAuth from '../composables/useAuth.js'

const auth = useAuth()

const form = reactive({
  login: auth.currentUser.value?.login || '',
  error: '',
  success: ''
})

function saveLogin() {
  form.error = ''
  form.success = ''

  const error = auth.updateLogin(form.login)

  if (error) {
    form.error = error
    return
  }

  form.success = 'Никнейм успешно изменён'
}
</script>

<template>
  <section v-if="auth.isAuth()" class="profile-page">
    <div class="page-head">
      <p class="page-label">ЛИЧНЫЙ КАБИНЕТ</p>
      <h1>Профиль пользователя</h1>
      <p>Здесь можно изменить никнейм и посмотреть историю заказов.</p>
    </div>

    <div class="profile-layout">
      <div class="form-card">
        <h2>Данные аккаунта</h2>

        <input
          v-model="form.login"
          placeholder="Никнейм"
        >

        <p>
          Почта: {{ auth.currentUser.value.email }}
        </p>

        <p>
          Роль: {{ auth.currentUser.value.role }}
        </p>

        <p v-if="form.error" class="error">
          {{ form.error }}
        </p>

        <p v-if="form.success" class="success">
          {{ form.success }}
        </p>

        <button class="card-btn" @click="saveLogin">
          Сохранить никнейм
        </button>
      </div>

      <div class="order-box">
        <h2>История заказов</h2>

        <div
          v-if="auth.currentUser.value.orders && auth.currentUser.value.orders.length"
        >
          <div
            v-for="order in auth.currentUser.value.orders"
            :key="order.id"
            class="history-order"
          >
            <h3>Заказ №{{ order.id }}</h3>
            <p>Дата: {{ order.date }}</p>
            <p>Телефон: {{ order.phone }}</p>
            <p>Адрес: {{ order.address }}</p>
            <p>Сумма: {{ order.total }} ₽</p>

            <ul>
              <li
                v-for="item in order.items"
                :key="item.id"
              >
                {{ item.name }} — {{ item.quantity }} шт.
              </li>
            </ul>
          </div>
        </div>

        <p v-else>
          Заказов пока нет.
        </p>
      </div>
    </div>
  </section>

  <section v-else class="empty-block">
    <h2>Нужно войти в аккаунт</h2>

    <RouterLink class="card-btn" :to="{ name: 'login' }">
      Войти
    </RouterLink>
  </section>
</template>