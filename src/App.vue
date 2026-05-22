<script setup>
import { useRouter } from 'vue-router'
import useAuth from './composables/useAuth.js'

const router = useRouter()
const auth = useAuth()

function logout() {
  auth.logout()
  router.push({ name: 'home' })
}
</script>

<template>
  <div class="app">
    <header class="header">
      <RouterLink
        class="logo"
        :to="{ name: 'home' }"
      >
        RideReady
      </RouterLink>

      <nav>
        <RouterLink :to="{ name: 'home' }">
          Главная
        </RouterLink>

        <RouterLink :to="{ name: 'catalog' }">
          Каталог
        </RouterLink>

        <RouterLink :to="{ name: 'about' }">
          О нас
        </RouterLink>

        <RouterLink :to="{ name: 'contacts' }">
          Контакты
        </RouterLink>

        <RouterLink :to="{ name: 'cart' }">
          Корзина
        </RouterLink>

        <RouterLink :to="{ name: 'favorites' }">
          Избранное
        </RouterLink>

        <RouterLink
          v-if="auth.isAuth()"
          :to="{ name: 'profile' }"
        >
          Личный кабинет
        </RouterLink>

        <RouterLink
          v-if="auth.isAdmin()"
          :to="{ name: 'admin' }"
        >
          Админка
        </RouterLink>
      </nav>

      <div class="user-panel">
        <template v-if="auth.isAuth()">
          <span class="user-icon">
            👤
          </span>

          <span class="user-login">
            {{ auth.currentUser.value.login }}
          </span>

          <button @click="logout">
            Выйти
          </button>
        </template>

        <template v-else>
          <RouterLink
            class="card-btn"
            :to="{ name: 'login' }"
          >
            Войти
          </RouterLink>
        </template>
      </div>
    </header>

    <main class="main">
      <RouterView />
    </main>

    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-column">
          <h2>RideReady</h2>

          <p>
            Интернет-магазин велосипедов, аксессуаров и деталей
            для города, спорта и активного отдыха.
          </p>
        </div>

        <div class="footer-column">
          <h3>Навигация</h3>

          <RouterLink :to="{ name: 'home' }">
            Главная
          </RouterLink>

          <RouterLink :to="{ name: 'catalog' }">
            Каталог
          </RouterLink>

          <RouterLink :to="{ name: 'about' }">
            О нас
          </RouterLink>

          <RouterLink :to="{ name: 'contacts' }">
            Контакты
          </RouterLink>
        </div>

        <div class="footer-column">
          <h3>Покупателю</h3>

          <RouterLink :to="{ name: 'cart' }">
            Корзина
          </RouterLink>

          <RouterLink :to="{ name: 'favorites' }">
            Избранное
          </RouterLink>

          <RouterLink
            v-if="auth.isAuth()"
            :to="{ name: 'profile' }"
          >
            Личный кабинет
          </RouterLink>

          <RouterLink
            v-else
            :to="{ name: 'login' }"
          >
            Войти
          </RouterLink>
        </div>

        <div class="footer-column">
          <h3>Контакты</h3>

          <p>+7 (999) 123-45-67</p>
          <p>support@rideready.ru</p>
          <p>г. Санкт-Петербург, ул. Велосипедная, 12</p>
        </div>
      </div>

      <div class="footer-bottom">
        <p>
          RideReady © 2026. Все права защищены.
        </p>
      </div>
    </footer>
  </div>
</template>