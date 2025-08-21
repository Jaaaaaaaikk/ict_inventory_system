<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
    <div
      class="bg-white rounded-2xl shadow-lg p-6 w-full max-w-xl animate-fadeIn relative overflow-y-auto max-h-[90vh]">

      <!-- Close button -->
      <button @click="$emit('close')"
        class="absolute top-3 right-3 text-gray-500 text-2xl hover:text-gray-700 cursor-pointer">
        ✕
      </button>

      <h2 class="text-xl font-semibold mb-6">
        {{ props.asset ? 'Edit Asset' : 'Add Asset' }}
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

        <!-- Asset Tag -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Asset Tag</label>
          <input v-model="form.asset_tag" placeholder="e.g. Item-001" class="input-field" />
        </div>

        <!-- Name -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Name</label>
          <input v-model="form.name" placeholder="Asset name" class="input-field" />
        </div>

        <!-- Category dropdown -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Category</label>
          <select v-model="form.category" class="input-field">
            <option value="" disabled>Select Category</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.name">
              {{ cat.name }}
            </option>
          </select>
        </div>

        <!-- Status dropdown -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Status</label>
          <select v-model="form.status" class="input-field">
            <option value="" disabled>Select Status</option>
            <option v-for="status in statuses" :key="status.id" :value="status.name">
              {{ status.name }}
            </option>
          </select>
        </div>

        <!-- Location -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Location / Department</label>
          <select v-model="form.location" class="input-field">
            <option value="" disabled>Select Department</option>
            <option v-for="dept in departments" :key="dept.id" :value="dept.name">
              {{ dept.name }}
            </option>
          </select>
        </div>

        <!-- Condition -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Condition</label>
          <input v-model="form.item_condition" placeholder="Good, Fair, Damaged" class="input-field" />
        </div>

        <!-- Current holder employee -->
        <div class="flex flex-col col-span-2">
          <label class="mb-1 font-medium text-gray-700">Current Holder Employee</label>
          <div class="flex gap-4 items-center mt-1">
            <input type="radio" id="hasEmployee" value="has" v-model="holderOption" />
            <label for="hasEmployee">Known Employee</label>
            <input type="radio" id="noEmployee" value="none" v-model="holderOption" />
            <label for="noEmployee">No Employee / Unassigned</label>
          </div>

          <input v-if="holderOption === 'has'" v-model="form.current_holder_name" placeholder="Employee Name"
            class="input-field mt-2" />
        </div>

        <!-- Purchase Date -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Purchase Date</label>
          <input v-model="form.purchase_date" type="date" class="input-field" />
        </div>

        <!-- Warranty Expiry -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Warranty Expiry</label>
          <input v-model="form.warranty_expiry" type="date" class="input-field" />
        </div>

      </div>

      <!-- Modal actions -->
      <div class="flex justify-end gap-3 mt-6">
        <button @click="$emit('close')" class="btn-cancel">Cancel</button>
        <button @click="saveAsset" class="btn-save">
          {{ props.asset ? 'Update' : 'Add' }}
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { reactive, watch, ref } from 'vue'
import { toast } from 'vue-sonner'

const props = defineProps({ asset: Object })
const emit = defineEmits(['close', 'saved'])

// For the radio button (Current holder)
const holderOption = ref('none')

// Departments list (replace with API fetch if needed)
const departments = ref([
  { id: 1, name: 'ICT' },
  { id: 2, name: 'Finance' },
  { id: 3, name: 'HR' }
])

// Categories list (replace with API fetch if needed)
const categories = ref([
  { id: 1, name: 'Laptop' },
  { id: 2, name: 'Monitor' },
  { id: 3, name: 'Printer' },
  { id: 4, name: 'Accessory' }
])

// Asset statuses list
const statuses = ref([
  { id: 1, name: 'In Use' },
  { id: 2, name: 'In Storage' },
  { id: 3, name: 'Under Repair' },
  { id: 4, name: 'Retired' }
])

// Form reactive object
const form = reactive({
  asset_tag: '',
  name: '',
  category: '',
  status: '',
  location: '',
  current_holder_name: '',
  current_holder_department: '',
  item_condition: '',
  purchase_date: '',
  warranty_expiry: '',
})

// Populate form when editing
watch(() => props.asset, (val) => {
  if (val) {
    Object.assign(form, val)
    holderOption.value = val.current_holder_name ? 'has' : 'none'
  } else {
    Object.keys(form).forEach(k => form[k] = '')
    holderOption.value = 'none'
  }
}, { immediate: true })

const saveAsset = async () => {
  try {
    if (holderOption.value === 'none') form.current_holder_name = ''

    if (props.asset) {
      await $fetch(`/api/assets/${props.asset.id}`, { method: 'PUT', body: form })
      toast.success('Asset updated')
    } else {
      await $fetch('/api/assets', { method: 'POST', body: form })
      toast.success('Asset added')
    }
    emit('saved')
  } catch (err) {
    toast.error('Failed to save asset')
    console.error(err)
  }
}
</script>

<style scoped>
.input-field {
  width: 100%;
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

.btn-cancel {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  background: #e5e7eb;
  color: #111827;
  transition: background 0.2s;
}

.btn-cancel:hover {
  background: #d1d5db;
}

.btn-save {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  background: #3b82f6;
  color: white;
  transition: background 0.2s;
}

.btn-save:hover {
  background: #2563eb;
}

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
