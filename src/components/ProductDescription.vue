<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import useProducts from '../composables/useProducts.js'

const route = useRoute()
const productData = useProducts()

const product = computed(() => {
  return productData.getProductById(route.params.id)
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
</script>

<template>
  <section
    v-if="product"
    class="description-page"
  >
    <div class="description-box">
      <h2>
        Описание
      </h2>

      <p>
        {{ product.description }}
      </p>

      <div class="product-rating">
        <strong>
          Рейтинг:
        </strong>

        <span>
          {{ averageRating }} ⭐
        </span>

        <span>
          ({{ product.reviews.length }} отзывов)
        </span>
      </div>
    </div>
  </section>
</template>