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
            <th class="px-6 py-3 text-left font-semibold text-gray-700">Category Name</th>
            <th class="px-6 py-3 text-center font-semibold text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="cat in categories" :key="cat.id">
            <td class="px-6 py-4 text-gray-700">{{ cat.name }}</td>
            <td class="px-6 py-4 text-center flex justify-center gap-2">
              <button @click="openModal(cat)"
                class="px-2 py-1 rounded border border-yellow-400 text-yellow-600 hover:bg-yellow-100 transition cursor-pointer">
                Edit
              </button>
              <button @click="deleteCategory(cat.id)"
                class="px-2 py-1 rounded border border-red-500 text-red-600 hover:bg-red-100 transition cursor-pointer">
                Delete
              </button>
            </td>
          </tr>
          <tr v-if="categories.length === 0">
            <td colspan="3" class="text-center text-gray-500 py-4">No categories found.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Reusable Modal -->
    <AddCategoriesModal :show="showModal" :category="selectedCategory" @close="closeModal" @save="saveCategory" />
  </div>
</template>

<script setup>
definePageMeta({ layout: "user-sidebar" });
import { ref, onMounted } from "vue";
import { toast } from "vue-sonner";
import AddCategoriesModal from "@/components/reusable/add-category-modal.vue";

const categories = ref([]);
const showModal = ref(false);
const selectedCategory = ref(null);

// Load categories from backend
const loadCategories = async () => {
  try {
    const res = await $fetch("/api/categories");
    if (res.success) {
      categories.value = res.data;
    } else {
      toast.error(res.message || "Failed to load categories");
    }
  } catch (err) {
    toast.error("Error loading categories");
  }
};

onMounted(loadCategories);

const openModal = (category = null) => {
  selectedCategory.value = category;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedCategory.value = null;
};

const saveCategory = async (category) => {
  try {
    if (category.id) {
      // Update
      const res = await $fetch(`/api/categories/${category.id}`, {
        method: "PUT",
        body: { name: category.name },
      });
      if (res.success) {
        toast.success("Category updated successfully");
        loadCategories();
      } else {
        toast.error(res.message);
      }
    } else {
      // Add
      const res = await $fetch("/api/categories", {
        method: "POST",
        body: { name: category.name },
      });
      if (res.success) {
        toast.success("Category added successfully");
        loadCategories();
      } else {
        toast.error(res.message);
      }
    }
  } catch (err) {
    toast.error("Error saving category");
  }
};

const deleteCategory = async (id) => {
  if (!confirm("Are you sure you want to delete this category?")) return;

  try {
    const res = await $fetch(`/api/categories/${id}`, { method: "DELETE" });
    if (res.success) {
      toast.success("Category deleted");
      loadCategories();
    } else {
      toast.error(res.message);
    }
  } catch (err) {
    toast.error("Error deleting category");
  }
};
</script>
