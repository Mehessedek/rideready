import { createRouter, createWebHistory } from 'vue-router'

import HomePage from './components/HomePage.vue'
import CatalogPage from './components/CatalogPage.vue'
import AppCatalog from './components/AppCatalog.vue'

import ProductDescription from './components/ProductDescription.vue'
import ProductSpecs from './components/ProductSpecs.vue'
import ProductReviews from './components/ProductReviews.vue'

import CartPage from './components/CartPage.vue'
import FavoritesPage from './components/FavoritesPage.vue'
import CheckoutPage from './components/CheckoutPage.vue'

import AboutPage from './components/AboutPage.vue'
import ContactsPage from './components/ContactsPage.vue'
import ProfilePage from './components/ProfilePage.vue'

import LoginPage from './components/LoginPage.vue'
import RegisterPage from './components/RegisterPage.vue'
import AdminLoginPage from './components/AdminLoginPage.vue'

import AdminPage from './components/AdminPage.vue'
import AdminGoodsPage from './components/AdminGoodsPage.vue'
import AdminAddPage from './components/AdminAddPage.vue'
import AdminEditPage from './components/AdminEditPage.vue'

import NotFoundPage from './components/NotFoundPage.vue'

import useAuth from './composables/useAuth.js'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage
  },

  {
    path: '/catalog',
    name: 'catalog',
    component: CatalogPage
  },

  {
    path: '/about',
    name: 'about',
    component: AboutPage
  },

  {
    path: '/contacts',
    name: 'contacts',
    component: ContactsPage
  },

  {
    path: '/cart',
    name: 'cart',
    component: CartPage
  },

  {
    path: '/favorites',
    name: 'favorites',
    component: FavoritesPage
  },

  {
    path: '/checkout',
    name: 'checkout',
    component: CheckoutPage
  },

  {
    path: '/profile',
    name: 'profile',
    component: ProfilePage
  },

  {
    path: '/login',
    name: 'login',
    component: LoginPage
  },

  {
    path: '/register',
    name: 'register',
    component: RegisterPage
  },

  {
    path: '/admin-login',
    name: 'admin-login',
    component: AdminLoginPage
  },

  {
    path: '/catalog/:id',
    component: AppCatalog,

    children: [
      {
        path: '',
        name: 'product',
        component: ProductDescription
      },

      {
        path: 'specs',
        name: 'product-specs',
        component: ProductSpecs
      },

      {
        path: 'reviews',
        name: 'product-reviews',
        component: ProductReviews
      }
    ]
  },

  {
    path: '/admin',
    component: AdminPage,

    meta: {
      requiresAdmin: true
    },

    children: [
      {
        path: '',
        name: 'admin',
        component: AdminGoodsPage
      },

      {
        path: 'add',
        name: 'admin-add',
        component: AdminAddPage
      },

      {
        path: 'edit/:id',
        name: 'admin-edit',
        component: AdminEditPage
      }
    ]
  },

  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundPage
  }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const auth = useAuth()

  if (
    to.matched.some(route => route.meta.requiresAdmin) &&
    !auth.isAdmin()
  ) {
    next({ name: 'admin-login' })
  } else {
    next()
  }
})