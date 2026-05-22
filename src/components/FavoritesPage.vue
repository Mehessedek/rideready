<script setup>
import { computed } from 'vue'
import useProducts from '../composables/useProducts.js'
import useCart from '../composables/useCart.js'

const productData = useProducts()
const cart = useCart()

const favoriteProducts = computed(() => {
  return cart.getFavoriteProducts(productData.products.value)
})
</script>

<template>
  <section class="favorites-page">
    <div class="page-head">
      <p class="page-label">RIDEREADY</p>
      <h1>Избранное</h1>
      <p>Товары, которые вы добавили в избранное.</p>
    </div>

    <div v-if="favoriteProducts.length" class="catalog-grid">
      <div
        class="product-card"
        v-for="product in favoriteProducts"
        :key="product.id"
      >
        <img :src="product.img" :alt="product.name">

        <div class="product-info">
          <p class="category">{{ product.category }}</p>
          <h2>{{ product.name }}</h2>
          <p>{{ product.description }}</p>
          <strong>{{ product.price }} ₽</strong>

          <div class="card-buttons">
            <RouterLink
              class="card-btn"
              :to="{ name: 'product', params: { id: product.id } }"
            >
              Подробнее
            </RouterLink>

            <button
              class="favorite-btn active"
              @click="cart.toggleFavorite(product.id)"
            >
              Убрать из избранного
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="empty-block">
      <h2>Избранное пустое</h2>

      <RouterLink class="card-btn" :to="{ name: 'catalog' }">
        Перейти в каталог
      </RouterLink>
    </div>
  </section>
</template>