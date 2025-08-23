<template>
  <div class="p-8 space-y-6">

    <!-- Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Check-In / Check-Out Logs</h1>
      <button @click="showModal = true"
        class="btn-save px-4 py-2 text-white font-medium rounded-lg shadow cursor-pointer">
        New Log
      </button>
    </div>

    <!-- Logs Table -->
    <div class="overflow-x-auto bg-white rounded-lg shadow border border-gray-300">
      <table class="min-w-max w-full divide-y divide-gray-200">
        <thead class="bg-gray-100 text-gray-800">
          <tr>
            <th class="px-4 py-2 text-left">Asset</th>
            <th class="px-4 py-2 text-left">Action</th>
            <th class="px-4 py-2 text-left">Performed By</th>
            <th class="px-4 py-2 text-left">Assigned To</th>
            <th class="px-4 py-2 text-left">Condition</th>
            <th class="px-4 py-2 text-left">Timestamp</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-if="logs.length === 0">
            <td :colspan="6" class="px-4 py-6 text-center text-gray-500">
              No logs found.
            </td>
          </tr>
          <tr v-for="log in logs" :key="log.id" class="hover:bg-gray-50 transition" v-else>
            <td class="px-4 py-2 font-medium text-gray-700">{{ log.asset_tag }}</td>
            <td class="px-4 py-2">
              <span :class="actionBadge(log.action)" class="px-2 py-1 rounded-full text-white text-sm font-medium">
                {{ log.action }}
              </span>
            </td>
            <td class="px-4 py-2 text-gray-700">{{ log.performed_by }}</td>
            <td class="px-4 py-2 text-gray-600">{{ log.assigned_to }}</td>
            <td class="px-4 py-2">
              <span :class="conditionBadge(log.condition_name)"
                class="px-2 py-1 rounded-full text-white text-sm font-medium">
                {{ log.condition_name }}
              </span>
            </td>
            <td class="px-4 py-2 text-gray-600">{{ log.timestamp }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="flex justify-center items-center gap-2 mt-4">
      <button @click="prevPage" :disabled="currentPage === 1" class="px-3 py-1 bg-gray-200 rounded">Prev</button>

      <button v-for="page in totalPagesArray" :key="page" @click="currentPage = page"
        :class="['px-3 py-1 rounded', currentPage === page ? 'bg-blue-500 text-white' : 'bg-gray-200']">
        {{ page }}
      </button>

      <button @click="nextPage" :disabled="currentPage === totalPages"
        class="px-3 py-1 bg-gray-200 rounded">Next</button>
    </div>

    <!-- Add Log Modal -->
    <AddLogModal :show="showModal" @close="showModal = false" @saved="handleSaved" />


  </div>
</template>

<script setup>
definePageMeta({ layout: 'user-sidebar' })
import { ref, onMounted, watch, computed } from 'vue'
import AddLogModal from '~/components/reusable/add-log-modal.vue'

const showModal = ref(false)
const logs = ref([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)

const loadLogs = async () => {
  try {
    const res = await $fetch(`/api/checkin-checkout?page=${currentPage.value}&limit=${pageSize.value}`)
    if (res?.success) {
      logs.value = res.data
      total.value = res.total
    }
  } catch (err) {
    console.error("Error loading logs:", err)
  }
}

// Reload logs when page changes
watch(currentPage, loadLogs)
onMounted(loadLogs)

// Badge styles
const actionBadge = (action) => {
  switch (action) {
    case 'Check-In': return 'bg-green-500'
    case 'Check-Out': return 'bg-blue-500'
    default: return 'bg-gray-400'
  }
}
const conditionBadge = (condition) => {
  switch (condition) {
    case 'Good': return 'bg-green-500'
    case 'Fair': return 'bg-yellow-500'
    case 'Damaged': return 'bg-red-500'
    default: return 'bg-gray-400'
  }
}

const handleSaved = async () => {
  currentPage.value = 1
  await loadLogs()
  showModal.value = false
}


// Pagination logic
const totalPages = computed(() => Math.ceil(total.value / pageSize.value))
const totalPagesArray = computed(() => Array.from({ length: totalPages.value }, (_, i) => i + 1))
const prevPage = () => { if (currentPage.value > 1) currentPage.value-- }
const nextPage = () => { if (currentPage.value < totalPages.value) currentPage.value++ }
</script>

<style scoped>
div.overflow-x-auto::-webkit-scrollbar {
  height: 6px;
}

div.overflow-x-auto::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
}
</style>
