<template>
  <footer class=" text-gray-600 text-sm py-4 px-6 flex justify-between items-center">
    <!-- Left side -->
    <div class="flex items-center gap-3">
      <img 
        v-if="logoSrc" 
        :src="logoSrc" 
        alt="Company Logo" 
        class="h-8 w-auto rounded-md shadow-sm"
      />
      <span class="font-medium">© {{ year }} {{ companyName }}</span>
    </div>

    <!-- Right side -->
    <p class="text-gray-500">Version {{ version }}</p>
  </footer>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  companyName: { type: String, default: 'Felcris Hotels & Resorts Corporation' },
  logoSrc: { type: String, default: '/images/logo/felcris-icon-white.png' },
  version: { type: String, default: '1.0.0' }
})

const year = ref(new Date().getFullYear())
</script>
