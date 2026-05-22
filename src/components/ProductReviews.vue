<script setup>
import { computed, reactive } from 'vue'
import { useRoute } from 'vue-router'

import useProducts from '../composables/useProducts.js'
import useAuth from '../composables/useAuth.js'

const route = useRoute()

const productData = useProducts()
const auth = useAuth()

const product = computed(() => {
  return productData.getProductById(route.params.id)
})

const form = reactive({
  text: '',
  rating: 5,
  error: ''
})

const averageRating = computed(() => {
  if (!product.value?.reviews?.length) {
    return 0
  }

  const total = product.value.reviews.reduce((sum, review) => {
    return sum + review.rating
  }, 0)

  return (total / product.value.reviews.length).toFixed(1)
})

function addReview() {
  form.error = ''

  if (!auth.isAuth()) {
    form.error = 'Чтобы оставить отзыв, войдите в аккаунт'
    return
  }

  if (!form.text.trim()) {
    form.error = 'Введите текст отзыва'
    return
  }

  product.value.reviews.push({
    id: Date.now(),
    user: auth.currentUser.value.login,
    text: form.text,
    rating: Number(form.rating),
    date: new Date().toLocaleDateString('ru-RU')
  })

  localStorage.setItem(
    'products',
    JSON.stringify(
      productData.products.value.map(product => {
        return {
          ...product,
          img: '',
          imgKey: product.imgKey
        }
      })
    )
  )

  form.text = ''
  form.rating = 5
}
</script>

<template>
  <section
    v-if="product"
    class="reviews-page"
  >
    <div class="reviews-header">
      <h2>
        Отзывы о товаре
      </h2>

      <div class="rating-box">
        <span class="rating-number">
          {{ averageRating }}
        </span>

        <span class="rating-stars">
          ⭐
        </span>

        <span>
          ({{ product.reviews.length }})
        </span>
      </div>
    </div>

    <div class="review-form">
      <h3>
        Оставить отзыв
      </h3>

      <textarea
        v-model="form.text"
        placeholder="Ваш отзыв"
      />

      <select v-model="form.rating">
        <option :value="5">5 ⭐</option>
        <option :value="4">4 ⭐</option>
        <option :value="3">3 ⭐</option>
        <option :value="2">2 ⭐</option>
        <option :value="1">1 ⭐</option>
      </select>

      <p
        v-if="form.error"
        class="error"
      >
        {{ form.error }}
      </p>

      <button
        class="card-btn"
        @click="addReview"
      >
        Отправить отзыв
      </button>
    </div>

    <div
      v-if="product.reviews.length"
      class="reviews-list"
    >
      <div
        v-for="review in product.reviews"
        :key="review.id"
        class="review-card"
      >
        <div class="review-top">
          <strong>
            {{ review.user }}
          </strong>

          <span>
            {{ review.date }}
          </span>
        </div>

        <div class="review-stars">
          {{ '⭐'.repeat(review.rating) }}
        </div>

        <p>
          {{ review.text }}
        </p>
      </div>
    </div>

    <div
      v-else
      class="empty-block"
    >
      <h2>
        Отзывов пока нет
      </h2>
    </div>
  </section>
</template>