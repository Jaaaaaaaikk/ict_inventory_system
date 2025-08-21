<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-800">Categories</h1>
      <button @click="openModal()" class="btn-save px-4 py-2 rounded-lg cursor-pointer">
        + Add Category
      </button>
    </div>

    <!-- Categories Table -->
    <div class="overflow-x-auto bg-white rounded-lg shadow border border-gray-300">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-100">
          <tr>
            <th class="px-6 py-3 text-left font-semibold text-gray-700">ID</th>
            <th class="px-6 py-3 text-left font-semibold text-gray-700">Name</th>
            <th class="px-6 py-3 text-center font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="cat in categories" :key="cat.id">
            <td class="px-6 py-4 text-gray-700">{{ cat.id }}</td>
            <td class="px-6 py-4 text-gray-700">{{ cat.name }}</td>
            <td class="px-6 py-4 text-center flex justify-center gap-2">
              <button @click="openModal(cat)"
                class="px-2 py-1 rounded border border-yellow-400 text-yellow-600 hover:bg-yellow-100 transition cursor-pointer">Edit</button>
              <button @click="deleteCategory(cat.id)"
                class="px-2 py-1 rounded border border-red-500 text-red-600 hover:bg-red-100 transition cursor-pointer">Delete</button>
            </td>
          </tr>
          <tr v-if="categories.length === 0">
            <td colspan="3" class="text-center text-gray-500 py-4">No categories found.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Add/Edit Modal -->
    <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div class="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md animate-fadeIn relative">
        <button @click="closeModal"
          class="absolute top-3 right-3 text-gray-500 text-2xl hover:text-gray-700 cursor-pointer">✕</button>

        <h2 class="text-xl font-semibold mb-4">{{ selectedCategory ? 'Edit' : 'Add' }} Category</h2>

        <input v-model="form.name" placeholder="Category Name" class="input-field w-full mb-4" />

        <div class="flex justify-end gap-3">
          <button @click="closeModal" class="btn-cancel cursor-pointer">Cancel</button>
          <button @click="saveCategory" class="btn-save cursor-pointer">
            {{ selectedCategory ? 'Update' : 'Add' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ layout: 'user-sidebar' })
import { ref, reactive } from 'vue'
import { toast } from 'vue-sonner'

const categories = ref([
  { id: 1, name: 'Laptop' },
  { id: 2, name: 'Printer' }
])

const showModal = ref(false)
const selectedCategory = ref(null)
const form = reactive({ name: '' })

const openModal = (category = null) => {
  selectedCategory.value = category
  form.name = category ? category.name : ''
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  selectedCategory.value = null
  form.name = ''
}

const saveCategory = () => {
  if (!form.name.trim()) {
    toast.error('Category name is required')
    return
  }

  if (selectedCategory.value) {
    // Update existing category
    selectedCategory.value.name = form.name
    toast.success('Category updated successfully')
  } else {
    // Add new category
    const newId = categories.value.length ? Math.max(...categories.value.map(c => c.id)) + 1 : 1
    categories.value.push({ id: newId, name: form.name })
    toast.success('Category added successfully')
  }

  closeModal()
}

const deleteCategory = (id) => {
  if (confirm('Are you sure you want to delete this category?')) {
    categories.value = categories.value.filter(c => c.id !== id)
    toast.success('Category deleted')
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
