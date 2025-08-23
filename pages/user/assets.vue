<template>
  <div class="p-8 space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-900">Assets</h1>
      <button @click="openAddModal"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer">
        + Add Asset
      </button>
    </div>

    <!-- Assets Table -->
    <div class="overflow-x-auto bg-white rounded-lg shadow border border-gray-300">
      <table class="min-w-max w-full divide-y divide-gray-200">
        <thead class="bg-gray-100 text-gray-800">
          <tr>
            <th class="px-4 py-2 whitespace-nowrap text-center align-middle">Asset Tag</th>
            <th class="px-4 py-2 whitespace-nowrap text-center align-middle">Name</th>
            <th class="px-4 py-2 whitespace-nowrap text-center align-middle">Category</th>
            <th class="px-4 py-2 whitespace-nowrap text-center align-middle">Current Holder Location</th>
            <th class="px-4 py-2 whitespace-nowrap text-center align-middle">Condition</th>
            <th class="px-4 py-2 whitespace-nowrap text-center align-middle">Purchase Date</th>
            <th class="px-4 py-2 whitespace-nowrap text-center align-middle">Warranty Expiry</th>
            <th class="px-4 py-2 whitespace-nowrap text-center align-middle">Status</th>
            <th class="px-4 py-2 whitespace-nowrap text-center align-middle">Actions</th>
          </tr>
        </thead>

        <tbody class="divide-y divide-gray-200">
          <tr v-if="assets.length === 0">
            <td colspan="9" class="px-4 py-6 text-center align-middle text-gray-500">
              🚫 No assets found. Click <span class="font-semibold">+ Add Asset</span> to create one.
            </td>
          </tr>

          <tr v-else v-for="asset in assets" :key="asset.id" class="hover:bg-gray-50 transition">
            <td class="px-4 py-2 font-medium text-gray-700 text-center align-middle">{{ asset.asset_tag }}</td>
            <td class="px-4 py-2 font-medium text-gray-800 text-center align-middle">{{ asset.name }}</td>
            <td class="px-4 py-2 text-gray-600 text-center align-middle">{{ asset.category_name || '—' }}</td>
            <td class="px-4 py-2 text-gray-600 text-center align-middle">{{ asset.department_name || 'Unassigned' }}
            </td>
            <td class="px-4 py-2 text-center align-middle">
              <span :class="conditionBadge(asset.condition_name)"
                class="px-2 py-1 rounded-full text-white text-sm font-medium">
                {{ asset.condition_name || '—' }}
              </span>
            </td>
            <td class="px-4 py-2 text-gray-600 text-center align-middle">{{ asset.purchase_date }}</td>
            <td class="px-4 py-2 text-gray-600 text-center align-middle">{{ asset.warranty_expiry }}</td>
            <td class="px-4 py-2 text-center align-middle">
              <span :class="statusBadge(asset.status_name)" class="px-2 py-1 rounded-full text-white text-sm font-medium">
                {{ asset.status_name || '—' }}
              </span>
            </td>
            <td class="px-4 py-2 flex justify-center gap-2 align-middle">
              <button @click="openEditModal(asset)"
                class="px-2 py-1 rounded border border-yellow-400 text-yellow-600 hover:bg-yellow-100 transition cursor-pointer">
                Edit
              </button>
              <button @click="deleteAsset(asset.id)"
                class="px-2 py-1 rounded border border-red-500 text-red-600 hover:bg-red-100 transition cursor-pointer">
                Delete
              </button>
            </td>
          </tr>
        </tbody>


      </table>
    </div>

    <!-- Add / Edit Modal -->
    <AssetModal v-if="showModal" :asset="selectedAsset" @close="closeModal" @saved="refreshAssets" />
  </div>
</template>

<script setup>
definePageMeta({ layout: 'user-sidebar' })

import { ref, onMounted } from 'vue'
import AssetModal from '@/components/reusable/add-asset-modal.vue'
import { toast } from 'vue-sonner'

const assets = ref([])
const showModal = ref(false)
const selectedAsset = ref(null)

// 🔹 Load all assets
const fetchAssets = async () => {
  try {
    const res = await $fetch('/api/assets')
    assets.value = res?.data || []
  } catch (err) {
    console.error(err)
    toast.error('Failed to load assets')
  }
}

// 🔹 Open Add
const openAddModal = () => {
  selectedAsset.value = null
  showModal.value = true
}

// 🔹 Open Edit
const openEditModal = (asset) => {
  selectedAsset.value = { ...asset }
  showModal.value = true
}

// 🔹 Close Modal
const closeModal = () => {
  showModal.value = false
  selectedAsset.value = null
}

// 🔹 Refresh after save
const refreshAssets = () => {
  closeModal()
  fetchAssets()
}

// 🔹 Delete Asset
const deleteAsset = async (id) => {
  if (!confirm('Are you sure you want to delete this asset?')) return
  try {
    await $fetch(`/api/assets/${id}`, { method: 'DELETE' })
    toast.success('Asset deleted')
    fetchAssets()
  } catch (err) {
    console.error(err)
    toast.error('Failed to delete asset')
  }
}

// Run on mount
onMounted(() => {
  fetchAssets()
})

// 🔹 Status Badge Colors
const statusBadge = (status) => {
  switch (status) {
    case 'In Use': return 'bg-green-500'
    case 'In Storage': return 'bg-gray-500'
    case 'Under Repair': return 'bg-yellow-500'
    case 'Retired': return 'bg-red-500'
    default: return 'bg-gray-400'
  }
}

// 🔹 Condition Badge Colors
const conditionBadge = (condition) => {
  switch (condition) {
    case 'Good': return 'bg-blue-500'
    case 'Fair': return 'bg-purple-500'
    case 'Damaged': return 'bg-orange-500'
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
