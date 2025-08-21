<template>
  <div
    class="dashboard-card flex items-center justify-between p-4 rounded-xl shadow-md hover:shadow-lg transition-all bg-white"
  >
    <div>
      <h3 class="text-gray-500 font-medium">{{ title }}</h3>
      <p class="text-2xl font-bold mt-1">{{ count }}</p>
    </div>
    <div class="text-4xl">
      {{ icon }}
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  count: { type: [Number, String], required: true },
  icon: { type: String, default: '📦' },
})
</script>

<style scoped>
.dashboard-card {
  background: linear-gradient(135deg, #fef3c7 0%, #fef9c3 100%);
}
</style>
