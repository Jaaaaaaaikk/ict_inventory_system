<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-800">Departments</h1>
      <button @click="openModal()" class="btn-save px-4 py-2 rounded-lg cursor-pointer">
        + Add Department
      </button>
    </div>

    <!-- 🔎 Search -->
    <div>
      <input v-model="searchQuery" type="text" placeholder="Search department..."
        class="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />
    </div>

    <!-- Departments Table -->
    <div class="overflow-x-auto bg-white rounded-lg shadow border border-gray-300">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-100">
          <tr>
            <th class="px-6 py-3 text-left font-semibold text-gray-700">Department Name</th>
            <th class="px-6 py-3 text-center font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="cat in paginatedDepartments" :key="cat.id">
            <td class="px-6 py-4 text-gray-700">{{ cat.name }}</td>
            <td class="px-6 py-4 text-center flex justify-center gap-2">
              <button @click="openModal(cat)"
                class="px-2 py-1 rounded border border-yellow-400 text-yellow-600 hover:bg-yellow-100 transition cursor-pointer">
                Edit
              </button>
              <button @click="deleteDepartment(cat.id)"
                class="px-2 py-1 rounded border border-red-500 text-red-600 hover:bg-red-100 transition cursor-pointer">
                Delete
              </button>
            </td>
          </tr>
          <tr v-if="filteredDepartments.length === 0">
            <td colspan="3" class="text-center text-gray-500 py-4">No departments found.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 🔹 Pagination Controls -->
    <div v-if="totalPages > 1" class="flex justify-center items-center space-x-2 mt-4">
      <button @click="currentPage--" :disabled="currentPage === 1"
        class="px-3 py-1 border rounded disabled:opacity-50 cursor-pointer">
        Prev
      </button>
      <span class="text-gray-700">Page {{ currentPage }} of {{ totalPages }}</span>
      <button @click="currentPage++" :disabled="currentPage === totalPages"
        class="px-3 py-1 border rounded disabled:opacity-50 cursor-pointer">
        Next
      </button>
    </div>

    <!-- Modal Component -->
    <AddDepartmentModal :show="showModal" :department="selectedDepartment" @close="closeModal" @save="saveDepartment" />
  </div>
</template>

<script setup>
definePageMeta({ layout: "user-sidebar" })
import { ref, onMounted, computed } from "vue"
import { toast } from "vue-sonner"
import AddDepartmentModal from "@/components/reusable/add-department-modal.vue"
import Swal from "sweetalert2"

const departments = ref([])
const showModal = ref(false)
const selectedDepartment = ref(null)
const searchQuery = ref("")

// 🔹 Pagination states
const currentPage = ref(1)
const perPage = ref(10) // 👈 change this for ideal limit

// Filtered list
const filteredDepartments = computed(() => {
  return departments.value.filter(dept =>
    dept.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

// Paginated departments
const paginatedDepartments = computed(() => {
  const start = (currentPage.value - 1) * perPage.value
  const end = start + perPage.value
  return filteredDepartments.value.slice(start, end)
})

// Total pages
const totalPages = computed(() =>
  Math.ceil(filteredDepartments.value.length / perPage.value)
)

// Load departments
const loadDepartments = async () => {
  try {
    const res = await fetch("/api/departments/load-departments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include"
    })
    const data = await res.json()
    if (data.success) {
      departments.value = data.departments
    } else {
      toast.error(data.message || "Failed to fetch departments")
    }
  } catch (err) {
    console.error(err)
    toast.error("Something went wrong while loading departments")
  }
}

const openModal = (department = null) => {
  selectedDepartment.value = department
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  selectedDepartment.value = null
}

const saveDepartment = async (dept) => {
  try {
    const url = dept.id
      ? "/api/departments/update-department"
      : "/api/departments/add-department"

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(dept)
    })
    const data = await res.json()

    if (data.success) {
      toast.success(data.message || "Saved successfully")
      await loadDepartments()
      closeModal()
    } else {
      toast.error(data.message || "Failed to save department")
    }
  } catch (err) {
    console.error(err)
    toast.error("Something went wrong while saving department")
  }
}

const deleteDepartment = async (id) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "This department will be moved to Trash. You can review it there before deciding to permanently delete it from the system.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, move it!",
    cancelButtonText: "Cancel"
  })

  if (!result.isConfirmed) return

  try {
    const res = await fetch("/api/departments/delete-department", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id })
    })
    const data = await res.json()

    if (data.success) {
      Swal.fire("Deleted!", data.message || "Department deleted.", "success")
      await loadDepartments()
    } else {
      Swal.fire("Error", data.message || "Failed to delete department", "error")
    }
  } catch (err) {
    console.error(err)
    Swal.fire("Error", "Something went wrong while deleting department", "error")
  }
}

onMounted(() => {
  loadDepartments()
})
</script>
