<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-4">
    <div class="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
      <h1 class="text-2xl font-bold mb-4">⏳ Access Pending</h1>
      <p class="text-gray-600 mb-6">
        Your account has been created successfully but is awaiting role assignment by the ICT Manager.
        Please check back later or contact support.
      </p>
      <button
        @click="logout"
        class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition cursor-pointer"
      >
        🔐 Back to Login
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { toast } from 'vue-sonner'

const router = useRouter()

const logout = async () => {
  await $fetch('/api/auth/logout', { method: 'POST' })
  toast.success('You have been logged out.')
  router.replace('/user/login')
}
</script>
