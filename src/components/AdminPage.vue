<template>
  <section class="admin-page">
    <div class="page-head">
      <p class="page-label">АДМИН-ПАНЕЛЬ</p>
      <h1>Управление товарами</h1>
      <p>Здесь можно добавлять и редактировать велосипеды.</p>
    </div>

    <div class="admin-actions">
      <RouterLink class="card-btn" :to="{ name: 'admin' }">
        Список товаров
      </RouterLink>

      <RouterLink class="card-btn" :to="{ name: 'admin-add' }">
        Добавить товар
      </RouterLink>
    </div>

    <RouterView />
  </section>
</template>