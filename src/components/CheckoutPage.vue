<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import useProducts from '../composables/useProducts.js'
import useCart from '../composables/useCart.js'
import useAuth from '../composables/useAuth.js'

const router = useRouter()
const productData = useProducts()
const cart = useCart()
const auth = useAuth()

const form = reactive({
  phone: '',
  address: '',
  error: '',
  success: ''
})

const cartProducts = computed(() => {
  return cart.getCartProducts(productData.products.value)
})

const totalPrice = computed(() => {
  return cartProducts.value.reduce((sum, product) => {
    return sum + product.price * product.quantity
  }, 0)
})

function payOrder() {
  form.error = ''
  form.success = ''

  if (!auth.isAuth()) {
    router.push({ name: 'login' })
    return
  }

  if (!form.phone.trim()) {
    form.error = 'Введите номер телефона'
    return
  }

  if (form.phone.length < 6) {
    form.error = 'Введите корректный номер телефона'
    return
  }

  if (!form.address.trim()) {
    form.error = 'Введите адрес доставки'
    return
  }

  const order = {
    id: Date.now(),
    date: new Date().toLocaleDateString('ru-RU'),
    phone: form.phone,
    address: form.address,
    total: totalPrice.value,
    items: cartProducts.value.map(product => {
      return {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity
      }
    })
  }

  auth.addOrder(order)
  cart.clearCart()

  form.success = 'Заказ успешно оформлен!'

  setTimeout(() => {
    router.push({ name: 'profile' })
  }, 1000)
}
</script>

<template>
  <section class="checkout-page">
    <div class="page-head">
      <p class="page-label">RIDEREADY</p>
      <h1>Оплата заказа</h1>
      <p>Введите данные для оформления заказа.</p>
    </div>

    <div v-if="!auth.isAuth()" class="empty-block">
      <h2>Нужно войти в аккаунт</h2>
      <p>Чтобы оформить заказ, войдите или зарегистрируйтесь.</p>

      <RouterLink class="card-btn" :to="{ name: 'login' }">
        Войти
      </RouterLink>

      <RouterLink class="secondary-btn" :to="{ name: 'register' }">
        Зарегистрироваться
      </RouterLink>
    </div>

    <div v-else-if="cartProducts.length" class="checkout-layout">
      <div class="form-card">
        <input v-model="form.phone" placeholder="Номер телефона">
        <input v-model="form.address" placeholder="Адрес доставки">

        <p v-if="form.error" class="error">
          {{ form.error }}
        </p>

        <p v-if="form.success" class="success">
          {{ form.success }}
        </p>

        <button class="card-btn" @click="payOrder">
          Подтвердить оплату
        </button>
      </div>

      <div class="order-box">
        <h2>Ваш заказ</h2>

        <div
          v-for="product in cartProducts"
          :key="product.id"
          class="order-item"
        >
          <span>{{ product.name }}</span>
          <strong>{{ product.quantity }} шт.</strong>
        </div>

        <h3>Итого: {{ totalPrice }} ₽</h3>
      </div>
    </div>

    <div v-else class="empty-block">
      <h2>Корзина пустая</h2>

      <RouterLink class="card-btn" :to="{ name: 'catalog' }">
        Вернуться в каталог
      </RouterLink>
    </div>
  </section>
</template>