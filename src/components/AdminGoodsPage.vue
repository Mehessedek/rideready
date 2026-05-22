<script setup>
import useProducts from '../composables/useProducts.js'

const productData = useProducts()
</script>

<template>
  <div class="admin-list">
    <div
      class="admin-card"
      v-for="product in productData.products.value"
      :key="product.id"
    >
      <img :src="product.img" :alt="product.name">

      <div>
        <h2>{{ product.name }}</h2>
        <p>{{ product.category }}</p>
        <strong>{{ product.price }} ₽</strong>
      </div>

      <div class="admin-buttons">
        <RouterLink
          class="card-btn"
          :to="{ name: 'admin-edit', params: { id: product.id } }"
        >
          Редактировать
        </RouterLink>
      </div>
    </div>
  </div>
</template>