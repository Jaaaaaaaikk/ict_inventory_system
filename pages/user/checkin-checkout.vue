<template>
  <div class="p-8 space-y-6">

    <!-- Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Check-In / Check-Out Logs</h1>
      <!-- Optional: Add export or filter buttons here -->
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
          <tr v-for="log in logs" :key="log.id" class="hover:bg-gray-50 transition">
            <td class="px-4 py-2 font-medium text-gray-700">{{ log.asset_tag }}</td>
            <td class="px-4 py-2">
              <span :class="actionBadge(log.action)" class="px-2 py-1 rounded-full text-white text-sm font-medium">
                {{ log.action }}
              </span>
            </td>
            <td class="px-4 py-2 text-gray-700">{{ log.performed_by }}</td>
            <td class="px-4 py-2 text-gray-600">{{ log.assigned_to }}</td>
            <td class="px-4 py-2">
              <span :class="conditionBadge(log.condition_notes)" class="px-2 py-1 rounded-full text-white text-sm font-medium">
                {{ log.condition_notes }}
              </span>
            </td>
            <td class="px-4 py-2 text-gray-600">{{ log.timestamp }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'user-sidebar' })
import { ref } from 'vue'

const logs = ref([
  {
    id: 1,
    asset_tag: 'ICT-001',
    action: 'Check-Out',
    performed_by: 'Jane Smith',
    assigned_to: 'Room 101',
    condition_notes: 'Good',
    timestamp: '2025-08-20 10:00'
  },
  {
    id: 2,
    asset_tag: 'MON-002',
    action: 'Check-In',
    performed_by: 'John Doe',
    assigned_to: 'ICT Department',
    condition_notes: 'Fair',
    timestamp: '2025-08-20 11:00'
  }
])

// Badge styles for action
const actionBadge = (action) => {
  switch (action) {
    case 'Check-In': return 'bg-green-500'
    case 'Check-Out': return 'bg-blue-500'
    default: return 'bg-gray-400'
  }
}

// Badge styles for condition notes
const conditionBadge = (condition) => {
  switch (condition) {
    case 'Good': return 'bg-green-500'
    case 'Fair': return 'bg-yellow-500'
    case 'Damaged': return 'bg-red-500'
    default: return 'bg-gray-400'
  }
}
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
