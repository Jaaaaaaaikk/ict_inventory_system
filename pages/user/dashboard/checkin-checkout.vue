<template>
  <div>
    <h1>Check-In/Check-Out Logs</h1>
    <table>
      <thead>
        <tr>
          <th>Asset</th>
          <th>Action</th>
          <th>Performed By</th>
          <th>Assigned To</th>
          <th>Condition Notes</th>
          <th>Timestamp</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="log in logs" :key="log.id">
          <td>{{ log.asset_tag }}</td>
          <td>{{ log.action }}</td>
          <td>{{ log.performed_by }}</td>
          <td>{{ log.assigned_to }}</td>
          <td>{{ log.condition_notes }}</td>
          <td>{{ log.timestamp }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'user-sidebar' })
import { ref } from 'vue'
const logs = ref([
  { id: 1, asset_tag: 'ICT-001', action: 'Check-Out', performed_by: 'Jane Smith', assigned_to: 'Room 101', condition_notes: 'Good', timestamp: '2025-08-20 10:00' }
])
</script>

<style scoped>
table { width: 100%; background: #fff; border-collapse: collapse; }
th, td { padding: 0.75rem; border-bottom: 1px solid #eee; }
th { background: #eebbc3; color: #232946; }
</style>