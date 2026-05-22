<script setup>
import { ref, computed } from 'vue'

import useProducts from '../composables/useProducts.js'
import useCart from '../composables/useCart.js'

const productData = useProducts()
const cart = useCart()

const searchQuery = ref('')
const selectedCategory = ref('')
const selectedSort = ref('')

const categories = computed(() => {
  return [
    ...new Set(
      productData.products.value.map(product => product.category)
    )
  ]
})

const filteredProducts = computed(() => {
  let products = [...productData.products.value]

  if (searchQuery.value.trim()) {
    products = products.filter(product =>
      product.name
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase())
    )
  }

  if (selectedCategory.value) {
    products = products.filter(product =>
      product.category === selectedCategory.value
    )
  }

  if (selectedSort.value === 'price-low') {
    products.sort((a, b) => Number(a.price) - Number(b.price))
  }

  if (selectedSort.value === 'price-high') {
    products.sort((a, b) => Number(b.price) - Number(a.price))
  }

  return products
})

function resetFilters() {
  searchQuery.value = ''
  selectedCategory.value = ''
  selectedSort.value = ''
}
</script>

<template>
  <section class="catalog-page">
    <div class="page-head">
      <p class="page-label">RIDEREADY</p>

      <h1>Каталог велосипедов</h1>

      <p>
        Выберите велосипед, аксессуар или деталь.
      </p>
    </div>

    <div class="filters">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Поиск по названию"
      >

      <select v-model="selectedCategory">
        <option value="">Все категории</option>

        <option
          v-for="category in categories"
          :key="category"
          :value="category"
        >
          {{ category }}
        </option>
      </select>

      <select v-model="selectedSort">
        <option value="">Без сортировки</option>
        <option value="price-low">Сначала дешёвые</option>
        <option value="price-high">Сначала дорогие</option>
      </select>

      <button class="cart-btn" @click="resetFilters">
        Сбросить
      </button>
    </div>

    <div
      v-if="filteredProducts.length"
      class="catalog-grid"
    >
      <div
        class="product-card"
        v-for="product in filteredProducts"
        :key="product.id"
      >
        <img
          :src="product.img"
          :alt="product.name"
        >

        <div class="product-info">
          <p class="category">
            {{ product.category }}
          </p>

          <h2>
            {{ product.name }}
          </h2>

          <p>
            {{ product.description }}
          </p>

          <strong>
            {{ product.price }} ₽
          </strong>

          <div class="card-buttons">
            <RouterLink
              class="card-btn"
              :to="{ name: 'product', params: { id: product.id } }"
            >
              Подробнее
            </RouterLink>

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
        </div>
      </div>
    </div>

    <div
      v-else
      class="empty-block"
    >
      <h2>Товары не найдены</h2>

      <p>
        Попробуйте изменить поиск или фильтр.
      </p>
    </div>
  </section>
</template>