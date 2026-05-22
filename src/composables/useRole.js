import { ref } from 'vue'

const admin = ref(false)

function isAdmin() {
  return admin.value
}

function setAdmin() {
  admin.value = true
}

function setGuest() {
  admin.value = false
}

function changeRole() {
  admin.value = !admin.value
}

export default function useRole() {
  return {
    admin,
    isAdmin,
    setAdmin,
    setGuest,
    changeRole
  }
}