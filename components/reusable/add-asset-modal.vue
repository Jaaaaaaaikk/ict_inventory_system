<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
    <div class="bg-white rounded-2xl shadow-lg w-full max-w-2xl p-6 animate-fadeIn relative">
      <button @click="emit('close')"
        class="absolute top-3 right-3 text-gray-500 text-2xl hover:text-gray-700 cursor-pointer">✕</button>

      <h2 class="text-xl font-semibold mb-4">
        {{ props.asset ? "Edit Asset" : "Add Asset" }}
      </h2>

      <!-- FORM -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Asset Tag -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Asset Tag</label>
          <input v-model="form.asset_tag" placeholder="e.g. AST-001" class="input-field" />
        </div>

        <!-- Serial Number -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Serial Number</label>
          <input v-model="form.serial_number" placeholder="e.g. SN123456789" class="input-field" />
        </div>

        <!-- Asset Name -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Asset Name</label>
          <input v-model="form.name" placeholder="e.g. Dell Laptop" class="input-field" />
        </div>

        <!-- Category -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Category</label>
          <select v-model="form.category_id" class="input-field">
            <option value="" disabled>Select Category</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </option>
          </select>
        </div>

        <!-- Status -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Status</label>
          <select v-model="form.status_id" class="input-field">
            <option value="" disabled>Select Status</option>
            <option v-for="stat in statuses" :key="stat.id" :value="stat.id">
              {{ stat.name }}
            </option>
          </select>
        </div>

        <!-- Location (Department only) -->
        <div class="flex flex-col md:col-span-2">
          <label class="mb-1 font-medium text-gray-700">Location (Department)</label>
          <select v-model="form.current_holder_department_id" class="input-field">
            <option value="" disabled>Select Department</option>
            <option v-for="dept in departments" :key="dept.id" :value="dept.id">
              {{ dept.name }}
            </option>
          </select>
        </div>

        <!-- Condition -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Condition</label>
          <select v-model="form.condition_id" class="input-field">
            <option value="" disabled>Select Condition</option>
            <option v-for="cond in conditions" :key="cond.id" :value="cond.id">
              {{ cond.name }}
            </option>
          </select>
        </div>

        <!-- Purchase Date -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Purchase Date</label>
          <input type="date" v-model="form.purchase_date" class="input-field" />
        </div>

        <!-- Warranty Expiry -->
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Warranty Expiry</label>
          <input type="date" v-model="form.warranty_expiry" class="input-field" />
        </div>
      </div>

      <!-- ACTIONS -->
      <div class="mt-6 flex justify-end gap-3">
        <button @click="emit('close')" class="btn-cancel cursor-pointer">Cancel</button>
        <button @click="saveAsset" class="btn-save cursor-pointer">
          {{ props.asset ? "Update" : "Save" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, ref, onMounted } from "vue"
import { toast } from "vue-sonner"

const props = defineProps({ asset: Object })
const emit = defineEmits(["close", "saved"])

// Dropdown lists
const categories = ref([])
const statuses = ref([])
const departments = ref([])
const conditions = ref([])

const form = reactive({
  asset_tag: "",
  serial_number: "",
  name: "",
  category_id: null,
  status_id: null,
  current_holder_department_id: null,
  condition_id: null,
  purchase_date: "",
  warranty_expiry: "",
})

const loadDropdowns = async () => {
  try {
    categories.value = (await $fetch("/api/modal-api/assets/categories")).data
    statuses.value = (await $fetch("/api/modal-api/assets/statuses")).data
    departments.value = (await $fetch("/api/modal-api/assets/departments")).data
    conditions.value = (await $fetch("/api/modal-api/assets/conditions")).data
  } catch (err) {
    console.error("Failed to load dropdowns", err)
    toast.error("Failed to load dropdowns")
  }
}

onMounted(loadDropdowns)

watch(
  () => props.asset,
  (val) => {
    if (val) {
      Object.assign(form, val)
    } else {
      Object.keys(form).forEach((k) => (form[k] = ""))
    }
  },
  { immediate: true }
)

const saveAsset = async () => {
  try {
    if (props.asset) {
      await $fetch(`/api/assets/${props.asset.id}`, {
        method: "PUT",
        body: form
      })
      toast.success("Asset updated")
    } else {
      await $fetch("/api/assets", {
        method: "POST",
        body: form
      })
      toast.success("Asset added")
    }
    emit("saved")
  } catch (err) {
    toast.error("Failed to save asset")
    console.error(err)
  }
}
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn { animation: fadeIn 0.2s ease-out; }
</style>
