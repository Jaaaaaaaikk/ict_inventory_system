<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
    <div class="bg-white rounded-2xl shadow-lg p-6 w-full max-w-xl animate-fadeIn relative overflow-y-auto max-h-[90vh]">

      <!-- Close button -->
      <button
        @click="$emit('close')"
        class="absolute top-3 right-3 text-gray-500 text-2xl hover:text-gray-700 cursor-pointer"
      >
        ✕
      </button>

      <h2 class="text-xl font-semibold mb-6">
        {{ props.log ? 'Edit Maintenance Log' : 'Add Maintenance Log' }}
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

        <!-- Asset dropdown -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Asset</label>
          <select v-model="form.asset_id" class="input-field">
            <option value="" disabled>Select Asset</option>
            <option v-for="asset in assets" :key="asset.id" :value="asset.id">
              {{ asset.asset_tag }} - {{ asset.name }}
            </option>
          </select>
        </div>

        <!-- Date picker -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Date</label>
          <input v-model="form.date" type="date" class="input-field" />
        </div>

        <!-- Issue -->
        <div class="flex flex-col col-span-2">
          <label class="mb-1 font-medium text-gray-700">Issue</label>
          <textarea v-model="form.issue" rows="3" placeholder="Describe the issue" class="input-field"></textarea>
        </div>

        <!-- Action Taken -->
        <div class="flex flex-col col-span-2">
          <label class="mb-1 font-medium text-gray-700">Action Taken</label>
          <textarea v-model="form.action_taken" rows="3" placeholder="Describe the action taken" class="input-field"></textarea>
        </div>

        <!-- Performed By -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Performed By</label>
          <select v-model="form.performed_by" class="input-field">
            <option value="" disabled>Select Staff</option>
            <option v-for="user in users" :key="user.id" :value="user.id">
              {{ user.first_name }} {{ user.last_name }}
            </option>
          </select>
        </div>

        <!-- Remarks -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Remarks</label>
          <input v-model="form.remarks" placeholder="Optional notes" class="input-field" />
        </div>

      </div>

      <!-- Modal actions -->
      <div class="flex justify-end gap-3 mt-6">
        <button @click="$emit('close')" class="btn-cancel">Cancel</button>
        <button @click="saveLog" class="btn-save">
          {{ props.log ? 'Update' : 'Add' }}
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { reactive, watch, ref } from 'vue'
import { toast } from 'vue-sonner'

const props = defineProps({ log: Object })
const emit = defineEmits(['close', 'saved'])

// Dummy asset and user data (replace with API fetch)
const assets = ref([
  { id: 1, asset_tag: 'ICT-001', name: 'Dell Latitude 5520' },
  { id: 2, asset_tag: 'ICT-002', name: 'HP Monitor 24"' }
])

const users = ref([
  { id: 1, first_name: 'Jane', last_name: 'Smith' },
  { id: 2, first_name: 'John', last_name: 'Doe' }
])

const form = reactive({
  asset_id: '',
  date: '',
  issue: '',
  action_taken: '',
  performed_by: '',
  remarks: ''
})

// Populate form when editing
watch(() => props.log, (val) => {
  if (val) Object.assign(form, val)
  else Object.keys(form).forEach(k => form[k] = '')
}, { immediate: true })

const saveLog = async () => {
  try {
    if (props.log) {
      // Update API call
      await $fetch(`/api/maintenance/${props.log.id}`, { method: 'PUT', body: form })
      toast.success('Maintenance log updated')
    } else {
      // Add API call
      await $fetch('/api/maintenance', { method: 'POST', body: form })
      toast.success('Maintenance log added')
    }
    emit('saved')
  } catch (err) {
    console.error(err)
    toast.error('Failed to save maintenance log')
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
.btn-cancel:hover { background: #d1d5db; }

.btn-save {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  background: #3b82f6;
  color: white;
  transition: background 0.2s;
}
.btn-save:hover { background: #2563eb; }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn { animation: fadeIn 0.2s ease-out; }
</style>
