<template>
  <section class="not-found-page">
    <h1>404</h1>
    <h2>Страница не найдена</h2>
    <p>Такой страницы нет в интернет-магазине RideReady.</p>

    <RouterLink class="card-btn" :to="{ name: 'home' }">
      На главную
    </RouterLink>
  </section>
</template>