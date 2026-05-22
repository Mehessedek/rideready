import { ref, watch } from 'vue'
import useAuth from './useAuth.js'

const auth = useAuth()

const cartItems = ref([])
const favoriteIds = ref([])

let isLoading = false

function getUserKey() {
  if (auth.currentUser.value) {
    return `user_${auth.currentUser.value.id}`
  }

  return 'guest'
}

function getCartKey() {
  return `cartItems_${getUserKey()}`
}

function getFavoritesKey() {
  return `favoriteIds_${getUserKey()}`
}

function loadUserData() {
  isLoading = true

  cartItems.value = JSON.parse(localStorage.getItem(getCartKey())) || []
  favoriteIds.value = JSON.parse(localStorage.getItem(getFavoritesKey())) || []

  isLoading = false
}

function saveCart() {
  if (isLoading) return

  localStorage.setItem(
    getCartKey(),
    JSON.stringify(cartItems.value)
  )
}

function saveFavorites() {
  if (isLoading) return

  localStorage.setItem(
    getFavoritesKey(),
    JSON.stringify(favoriteIds.value)
  )
}

loadUserData()

watch(
  () => auth.currentUser.value,
  () => {
    loadUserData()
  }
)

watch(
  cartItems,
  () => {
    saveCart()
  },
  { deep: true }
)

watch(
  favoriteIds,
  () => {
    saveFavorites()
  },
  { deep: true }
)

function addToCart(product) {
  const item = cartItems.value.find(item => item.id === product.id)

  if (item) {
    item.quantity++
  } else {
    cartItems.value.push({
      id: product.id,
      quantity: 1
    })
  }
}

function decreaseQuantity(productId) {
  const item = cartItems.value.find(item => item.id === productId)

  if (!item) return

  item.quantity--

  if (item.quantity <= 0) {
    cartItems.value = cartItems.value.filter(item => item.id !== productId)
  }
}

function removeFromCart(productId) {
  cartItems.value = cartItems.value.filter(item => item.id !== productId)
}

function clearCart() {
  cartItems.value = []
}

function getQuantity(productId) {
  const item = cartItems.value.find(item => item.id === productId)

  return item ? item.quantity : 0
}

function getCartProducts(products) {
  return cartItems.value
    .map(cartItem => {
      const product = products.find(product => product.id === cartItem.id)

      if (!product) return null

      return {
        ...product,
        quantity: cartItem.quantity
      }
    })
    .filter(Boolean)
}

function toggleFavorite(productId) {
  if (favoriteIds.value.includes(productId)) {
    favoriteIds.value = favoriteIds.value.filter(id => id !== productId)
  } else {
    favoriteIds.value.push(productId)
  }
}

function isFavorite(productId) {
  return favoriteIds.value.includes(productId)
}

function getFavoriteProducts(products) {
  return products.filter(product => favoriteIds.value.includes(product.id))
}

export default function useCart() {
  return {
    cartItems,
    favoriteIds,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    getQuantity,
    getCartProducts,
    toggleFavorite,
    isFavorite,
    getFavoriteProducts
  }
}