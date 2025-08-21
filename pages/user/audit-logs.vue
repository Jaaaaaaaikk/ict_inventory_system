<template>
  <div class="space-y-6">

    <!-- Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-800">Audit Logs</h1>
    </div>

    <!-- Filters (optional) -->
    <div class="flex flex-wrap gap-4 items-center bg-white p-4 rounded-2xl shadow">
      <input
        v-model="search"
        type="text"
        placeholder="Search by user, action, or asset..."
        class="input-field flex-1"
      />
      <select v-model="filterAction" class="input-field w-48">
        <option value="">All Actions</option>
        <option v-for="act in actions" :key="act" :value="act">{{ act }}</option>
      </select>
    </div>

    <!-- Audit Logs Table -->
    <div class="bg-white rounded-2xl shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-100">
          <tr>
            <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">User</th>
            <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
            <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
            <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Asset</th>
            <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Timestamp</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="log in filteredLogs" :key="log.id">
            <td class="px-6 py-4 text-sm text-gray-700">{{ log.user_name }}</td>
            <td class="px-6 py-4 text-sm text-gray-700">{{ log.action }}</td>
            <td class="px-6 py-4 text-sm text-gray-700">{{ log.description }}</td>
            <td class="px-6 py-4 text-sm text-gray-700">{{ log.asset_tag || '-' }}</td>
            <td class="px-6 py-4 text-sm text-gray-700">{{ log.timestamp }}</td>
          </tr>
          <tr v-if="filteredLogs.length === 0">
            <td colspan="5" class="text-center text-gray-500 py-4">No audit logs found.</td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script setup>
definePageMeta({ layout: 'user-sidebar' })
import { ref, computed } from 'vue'

// Search & filter
const search = ref('')
const filterAction = ref('')

// Example actions
const actions = ['Add', 'Edit', 'Delete', 'View']

// Example audit logs (replace with API fetch)
const logs = ref([
  { id: 1, user_name: 'Jane Smith', action: 'Add', description: 'Added new asset', asset_tag: 'ICT-001', timestamp: '2025-08-21 09:00' },
  { id: 2, user_name: 'John Doe', action: 'Edit', description: 'Updated asset condition', asset_tag: 'ICT-002', timestamp: '2025-08-21 10:30' },
  { id: 3, user_name: 'Jane Smith', action: 'Delete', description: 'Removed asset from inventory', asset_tag: 'ICT-003', timestamp: '2025-08-21 11:15' },
])

const filteredLogs = computed(() => {
  return logs.value.filter(log => {
    const matchesSearch =
      log.user_name.toLowerCase().includes(search.value.toLowerCase()) ||
      log.action.toLowerCase().includes(search.value.toLowerCase()) ||
      (log.asset_tag && log.asset_tag.toLowerCase().includes(search.value.toLowerCase()))
    const matchesAction = filterAction.value ? log.action === filterAction.value : true
    return matchesSearch && matchesAction
  })
})
</script>

<style scoped>
.input-field {
  padding: 0.5rem 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid #d1d5db;
  outline: none;
  transition: all 0.2s;
}
.input-field:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn { animation: fadeIn 0.2s ease-out; }
</style>
