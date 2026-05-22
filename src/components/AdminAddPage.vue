<script setup>
import { reactive, computed } from 'vue'
import { router } from '../route.js'
import useProducts from '../composables/useProducts.js'

const productData = useProducts()

const imageKeys = computed(() => {
  return productData.getImageKeys()
})

const product = reactive({
  name: '',
  description: '',
  img: '',
  price: '',
  category: '',
  type: '',
  frame: '',
  wheels: '',
  speeds: '',
  brakes: ''
})

const errors = reactive({})

function validateField(field) {
  if (!product[field].toString().trim()) {
    errors[field] = 'Поле обязательно для заполнения'
    return false
  }

  if (field === 'price' && (isNaN(product.price) || Number(product.price) <= 0)) {
    errors.price = 'Цена должна быть положительным числом'
    return false
  }

  errors[field] = ''
  return true
}

function validateForm() {
  const fields = [
    'name',
    'description',
    'img',
    'price',
    'category',
    'type',
    'frame',
    'wheels',
    'speeds',
    'brakes'
  ]

  for (const field of fields) {
    if (!validateField(field)) {
      return false
    }
  }

  return true
}

function addNewProduct() {
  if (!validateForm()) return

  productData.addProduct({
    name: product.name,
    description: product.description,
    img: product.img,
    price: product.price,
    category: product.category,
    specs: {
      type: product.type,
      frame: product.frame,
      wheels: product.wheels,
      speeds: product.speeds,
      brakes: product.brakes
    }
  })

  router.push({ name: 'admin' })
}
</script>

<template>
  <section>
    <h2>Добавить велосипед</h2>

    <div class="form-card">
      <input
        v-model="product.name"
        @input="validateField('name')"
        placeholder="Название"
      >
      <p class="error">{{ errors.name }}</p>

      <input
        v-model="product.description"
        @input="validateField('description')"
        placeholder="Описание"
      >
      <p class="error">{{ errors.description }}</p>

      <select
        v-model="product.img"
        @change="validateField('img')"
      >
        <option disabled value="">
          Выберите картинку
        </option>

        <option
          v-for="imageKey in imageKeys"
          :key="imageKey"
          :value="imageKey"
        >
          {{ imageKey }}
        </option>
      </select>
      <p class="error">{{ errors.img }}</p>

      <input
        v-model="product.price"
        @input="validateField('price')"
        placeholder="Цена"
      >
      <p class="error">{{ errors.price }}</p>

      <input
        v-model="product.category"
        @input="validateField('category')"
        placeholder="Категория"
      >
      <p class="error">{{ errors.category }}</p>

      <input
        v-model="product.type"
        @input="validateField('type')"
        placeholder="Тип велосипеда"
      >
      <p class="error">{{ errors.type }}</p>

      <input
        v-model="product.frame"
        @input="validateField('frame')"
        placeholder="Рама"
      >
      <p class="error">{{ errors.frame }}</p>

      <input
        v-model="product.wheels"
        @input="validateField('wheels')"
        placeholder="Колёса"
      >
      <p class="error">{{ errors.wheels }}</p>

      <input
        v-model="product.speeds"
        @input="validateField('speeds')"
        placeholder="Скорости"
      >
      <p class="error">{{ errors.speeds }}</p>

      <input
        v-model="product.brakes"
        @input="validateField('brakes')"
        placeholder="Тормоза"
      >
      <p class="error">{{ errors.brakes }}</p>

      <button class="card-btn" @click="addNewProduct">
        Добавить товар
      </button>
    </div>
  </section>
</template>