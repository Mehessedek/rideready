import { ref } from 'vue'

const currentUser = ref(JSON.parse(localStorage.getItem('currentUser')) || null)
const users = ref(JSON.parse(localStorage.getItem('users')) || [])

function saveUsers() {
  localStorage.setItem('users', JSON.stringify(users.value))
}

function saveCurrentUser() {
  localStorage.setItem('currentUser', JSON.stringify(currentUser.value))
}

function register(user) {
  const isLoginBusy = users.value.some(item => item.login === user.login)
  const isEmailBusy = users.value.some(item => item.email === user.email)

  if (isLoginBusy) {
    return 'Такой логин уже занят'
  }

  if (isEmailBusy) {
    return 'Такая почта уже зарегистрирована'
  }

  const newUser = {
    id: Date.now(),
    login: user.login,
    email: user.email,
    password: user.password,
    phone: user.phone || '',
    role: 'client',
    orders: []
  }

  users.value.push(newUser)
  currentUser.value = newUser

  saveUsers()
  saveCurrentUser()

  return ''
}

function login(loginOrEmail, password) {
  const foundUser = users.value.find(user => {
    return (
      (user.login === loginOrEmail || user.email === loginOrEmail) &&
      user.password === password
    )
  })

  if (!foundUser) {
    return 'Неверный логин, почта или пароль'
  }

  if (!foundUser.orders) {
    foundUser.orders = []
  }

  currentUser.value = foundUser

  saveUsers()
  saveCurrentUser()

  return ''
}

function adminLogin(login, password) {
  if (login !== 'admin1' || password !== 'admin1') {
    return 'Неверный логин или пароль администратора'
  }

  currentUser.value = {
    id: 1,
    login: 'admin1',
    email: 'admin@rideready.ru',
    role: 'admin',
    orders: []
  }

  saveCurrentUser()

  return ''
}

function logout() {
  currentUser.value = null
  localStorage.removeItem('currentUser')
}

function isAuth() {
  return currentUser.value !== null
}

function isAdmin() {
  return currentUser.value?.role === 'admin'
}

function updateLogin(newLogin) {
  if (!currentUser.value) {
    return 'Пользователь не найден'
  }

  if (!newLogin.trim()) {
    return 'Введите новый никнейм'
  }

  if (newLogin.length < 3) {
    return 'Никнейм должен быть минимум 3 символа'
  }

  const isBusy = users.value.some(user => {
    return user.login === newLogin && user.id !== currentUser.value.id
  })

  if (isBusy) {
    return 'Такой никнейм уже занят'
  }

  currentUser.value.login = newLogin

  const userIndex = users.value.findIndex(user => user.id === currentUser.value.id)

  if (userIndex !== -1) {
    users.value[userIndex].login = newLogin
  }

  saveUsers()
  saveCurrentUser()

  return ''
}

function addOrder(order) {
  if (!currentUser.value) return

  const userIndex = users.value.findIndex(user => user.id === currentUser.value.id)

  if (userIndex !== -1) {
    if (!users.value[userIndex].orders) {
      users.value[userIndex].orders = []
    }

    users.value[userIndex].orders.push(order)

    currentUser.value = {
      ...users.value[userIndex]
    }
  } else {
    if (!currentUser.value.orders) {
      currentUser.value.orders = []
    }

    currentUser.value.orders.push(order)
  }

  saveUsers()
  saveCurrentUser()
}

export default function useAuth() {
  return {
    currentUser,
    users,
    register,
    login,
    adminLogin,
    logout,
    isAuth,
    isAdmin,
    updateLogin,
    addOrder
  }
}