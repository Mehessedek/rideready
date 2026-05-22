<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import useProducts from '../composables/useProducts'

const route = useRoute()
const productData = useProducts()

const product = computed(() => productData.getProductById(route.params.id))
</script>

<template>
  <div v-if="product" class="info-card">
    <h2>Характеристики</h2>

    <p><b>Тип:</b> {{ product.specs.type }}</p>
    <p><b>Рама:</b> {{ product.specs.frame }}</p>
    <p><b>Колёса:</b> {{ product.specs.wheels }}</p>
    <p><b>Скорости:</b> {{ product.specs.speeds }}</p>
    <p><b>Тормоза:</b> {{ product.specs.brakes }}</p>
  </div>
</template>