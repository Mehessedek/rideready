<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import useProducts from '../composables/useProducts.js'
import useAuth from '../composables/useAuth.js'
import useCart from '../composables/useCart.js'

const route = useRoute()
const productData = useProducts()
const auth = useAuth()
const cart = useCart()

const product = computed(() => {
  return productData.getProductById(route.params.id)
})
</script>

<template>
  <section v-if="product" class="product-page">
    <div class="product-main">
      <img :src="product.img" :alt="product.name">

      <div>
        <p class="page-label">{{ product.category }}</p>
        <h1>{{ product.name }}</h1>
        <p>{{ product.description }}</p>
        <strong class="product-price">{{ product.price }} ₽</strong>

        <div class="card-buttons">
          <div
            v-if="cart.getQuantity(product.id)"
            class="quantity-control"
          >
            <button @click="cart.decreaseQuantity(product.id)">
              -
            </button>

            <span>
              {{ cart.getQuantity(product.id) }}
            </span>

            <button @click="cart.addToCart(product)">
              +
            </button>
          </div>

          <button
            v-else
            class="cart-btn"
            @click="cart.addToCart(product)"
          >
            Добавить в корзину
          </button>

          <button
            class="favorite-btn"
            :class="{ active: cart.isFavorite(product.id) }"
            @click="cart.toggleFavorite(product.id)"
          >
            {{ cart.isFavorite(product.id) ? 'В избранном' : 'В избранное' }}
          </button>
        </div>

        <RouterLink
          v-if="auth.isAdmin()"
          class="card-btn"
          :to="{ name: 'admin-edit', params: { id: product.id } }"
        >
          Редактировать товар
        </RouterLink>
      </div>
    </div>

    <div class="product-tabs">
      <RouterLink :to="{ name: 'product', params: { id: product.id } }">
        Описание
      </RouterLink>

      <RouterLink :to="{ name: 'product-specs', params: { id: product.id } }">
        Характеристики
      </RouterLink>

      <RouterLink :to="{ name: 'product-reviews', params: { id: product.id } }">
        Отзывы
      </RouterLink>
    </div>

    <RouterView />
  </section>

  <section v-else class="empty-block">
    <h1>Товар не найден</h1>

    <RouterLink class="card-btn" :to="{ name: 'catalog' }">
      Вернуться в каталог
    </RouterLink>
  </section>
</template>