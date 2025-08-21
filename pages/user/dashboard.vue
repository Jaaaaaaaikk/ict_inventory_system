<template>
  <div class="dashboard-container space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center bg-white p-6 rounded-xl shadow">
      <h1 class="text-2xl font-bold">Welcome, {{ user?.first_name || 'User' }}</h1>
      <p class="text-gray-500 font-medium">{{ user?.role_name || 'Role' }}</p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <DashboardCard title="Total Assets" :count="assetCount" icon="📦" />
      <DashboardCard title="Pending Maintenance" :count="pendingMaintenance" icon="🛠️" />
      <DashboardCard title="Recent Logs" :count="recentLogs.length" icon="📝" />
    </div>

    <!-- Quick Actions (Manager Only) -->
    <div v-if="user?.role_name === 'ICT MANAGER'" class="mb-6">
      <h2 class="font-semibold mb-2">Quick Actions</h2>
      <div class="flex gap-4">
        <NuxtLink class="btn-primary" to="/user/categories">Add Category</NuxtLink>
        <NuxtLink class="btn-primary" to="/user/departments">Add Department</NuxtLink>
        <NuxtLink class="btn-primary" to="/user/assets">Add Asset</NuxtLink>
      </div>
    </div>

    <!-- Recent Activity Logs -->
    <div>
      <h2 class="font-semibold mb-2">Recent Activity</h2>
      <table class="w-full bg-white rounded-lg shadow">
        <thead>
          <tr class="bg-blue-100 text-left">
            <th class="p-2">Action</th>
            <th class="p-2">Performed By</th>
            <th class="p-2">Asset</th>
            <th class="p-2">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="log in recentLogs" :key="log.id" class="border-b hover:bg-gray-50">
            <td class="p-2">{{ log.action }}</td>
            <td class="p-2">{{ log.user_name }}</td>
            <td class="p-2">{{ log.asset_tag }}</td>
            <td class="p-2">{{ log.timestamp }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'user-sidebar' })

import { ref } from 'vue'
import DashboardCard from '@/components/reusable/dashboard-card.vue'

const user = useState('user')
const assetCount = ref(124)
const pendingMaintenance = ref(5)
const recentLogs = ref([
  { id: 1, action: 'Checked Out', user_name: 'Jane Smith', asset_tag: 'ICT-001', timestamp: '2025-08-21 09:00' },
  { id: 2, action: 'Maintenance Done', user_name: 'John Doe', asset_tag: 'ICT-005', timestamp: '2025-08-21 08:30' },
])
</script>

<style scoped>
.btn-primary {
  padding: 0.5rem 1rem;
  background-color: #0284c7;
  color: white;
  font-weight: bold;
  border-radius: 0.5rem;
  transition: all 0.2s;
}
.btn-primary:hover {
  background-color: #0369a1;
}
</style>
