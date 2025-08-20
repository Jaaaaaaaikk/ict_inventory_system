<template>
  <div>
    <div class="header">
      <h1>Assets</h1>
      <button @click="showAddModal = true">Add Asset</button>
    </div>
    <table class="assets-table">
      <thead>
        <tr>
          <th>Asset Tag</th>
          <th>Name</th>
          <th>Category</th>
          <th>Status</th>
          <th>Location</th>
          <th>Assigned To</th>
          <th>Condition</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="asset in assets" :key="asset.id">
          <td>{{ asset.asset_tag }}</td>
          <td>{{ asset.name }}</td>
          <td>{{ asset.category }}</td>
          <td>{{ asset.status }}</td>
          <td>{{ asset.location }}</td>
          <td>{{ asset.assigned_to }}</td>
          <td>{{ asset.condition }}</td>
          <td>
            <button @click="editAsset(asset)">Edit</button>
            <button @click="deleteAsset(asset.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
    <AssetModal v-if="showAddModal" @close="showAddModal = false" />
  </div>
</template>

<script setup>
definePageMeta({ layout: 'user-sidebar' })
import { ref } from 'vue'
import AssetModal from '@/components/asset-modal.vue'
const showAddModal = ref(false)
const assets = ref([
  { id: 1, asset_tag: 'ICT-001', name: 'Dell Latitude 5520', category: 'Laptop', status: 'In Use', location: 'Room 204', assigned_to: 'John Doe', condition: 'Good' }
])
function editAsset(asset) { showAddModal.value = true }
function deleteAsset(id) { /* API call */ }
</script>

<style scoped>
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
.assets-table { width: 100%; border-collapse: collapse; background: #fff; }
.assets-table th, .assets-table td { padding: 0.75rem; border-bottom: 1px solid #eee; }
.assets-table th { background: #eebbc3; color: #232946; }
.assets-table tr:hover { background: #f5f5fa; }
</style>