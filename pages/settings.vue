<template>
  <div class="space-y-8">
    <!-- Profile Settings -->
    <section class="bg-white rounded-xl shadow p-6">
      <h2 class="text-xl font-semibold mb-4">👤 Profile Settings</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input type="text" placeholder="First Name" v-model="profile.first_name"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        <input type="text" placeholder="Middle Name" v-model="profile.middle_name"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        <input type="text" placeholder="Last Name" v-model="profile.last_name"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        <!-- Role (read-only field) -->
        <input type="text" placeholder="Role" v-model="profile.role_name"
          class="w-full px-4 py-2 border border-gray-200 bg-gray-100 rounded-lg text-gray-700 cursor-not-allowed"
          readonly />
      </div>

      <button
        class="mt-6 bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
        @click="openModal">
        Save Changes
      </button>
    </section>

    <!-- Modal -->
    <ModalConfirmation :isOpen="isModalOpen" @close="isModalOpen = false" @confirm="submitProfile" />
  </div>
</template>

<script setup>
definePageMeta({ layout: 'user-sidebar' })

import { ref, onMounted } from 'vue'
import { toast } from 'vue-sonner'
import ModalConfirmation from '~/components/reusable/modal-confirmation.vue'

const profile = ref({
  first_name: '',
  middle_name: '',
  last_name: '',
  role_name: ''
})

const isModalOpen = ref(false)

onMounted(async () => {
  try {
    const { user } = await $fetch('/api/users/profile')
    profile.value = { ...user }
  } catch (err) {
    console.error('Error loading profile:', err)
  }
})

const openModal = () => {
  isModalOpen.value = true
}

const submitProfile = async () => {
  isModalOpen.value = false
  try {
    await $fetch('/api/users/update-profile', {
      method: 'POST',
      body: profile.value
    })
    toast.success('Profile updated successfully!')
  } catch (err) {
    toast.error('Failed to update profile')
  }
}
</script>
