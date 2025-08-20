<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
  >
    <div class="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md animate-fadeIn">
      <h2 class="text-xl font-semibold mb-4">Confirm Changes</h2>
      <p class="text-gray-600 mb-6">
        Are you sure you want to save these changes to your profile?
      </p>

      <div class="flex justify-end gap-3">
        <button
          class="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition cursor-pointer"
          @click="close"
        >
          Cancel
        </button>
        <button
          class="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition cursor-pointer"
          @click="confirm"
        >
          Yes, Save
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  isOpen: { type: Boolean, default: false },
})

const emits = defineEmits(['close', 'confirm'])

const close = () => emits('close')
const confirm = () => emits('confirm')
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fadeIn {
  animation: fadeIn 0.2s ease-out;
}
</style>
