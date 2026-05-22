<script setup>
import { computed } from 'vue'
import useProducts from '../composables/useProducts.js'
import useCart from '../composables/useCart.js'

const productData = useProducts()
const cart = useCart()

const cartProducts = computed(() => {
  return cart.getCartProducts(productData.products.value)
})

const totalPrice = computed(() => {
  return cartProducts.value.reduce((sum, product) => {
    return sum + product.price * product.quantity
  }, 0)
})
</script>

<template>
  <section class="cart-page">
    <div class="page-head">
      <p class="page-label">RIDEREADY</p>

      <h1>Корзина</h1>

      <p>
        Товары, которые вы добавили в корзину.
      </p>
    </div>

    <div
      v-if="cartProducts.length"
      class="admin-list"
    >
      <div
        class="admin-card"
        v-for="product in cartProducts"
        :key="product.id"
      >
        <img
          :src="product.img"
          :alt="product.name"
        >

        <div>
          <h2>
            {{ product.name }}
          </h2>

          <p>
            {{ product.category }}
          </p>

          <strong>
            {{ product.price }} ₽
          </strong>

          <div class="quantity-control">
            <button @click="cart.decreaseQuantity(product.id)">
              -
            </button>

            <span>
              {{ product.quantity }}
            </span>

            <button @click="cart.addToCart(product)">
              +
            </button>
          </div>
        </div>

        <div class="admin-buttons">
          <strong>
            {{ product.price * product.quantity }} ₽
          </strong>

          <button
            class="cart-btn"
            @click="cart.removeFromCart(product.id)"
          >
            Удалить
          </button>
        </div>
      </div>

      <div class="cart-total">
        <h2>
          Итого: {{ totalPrice }} ₽
        </h2>

        <RouterLink
          class="card-btn"
          :to="{ name: 'checkout' }"
        >
          Оплатить
        </RouterLink>
      </div>
    </div>

    <div
      v-else
      class="empty-block"
    >
      <h2>
        Корзина пустая
      </h2>

      <RouterLink
        class="card-btn"
        :to="{ name: 'catalog' }"
      >
        Перейти в каталог
      </RouterLink>
    </div>
  </section>
</template>