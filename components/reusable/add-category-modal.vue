<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
    <div class="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md animate-fadeIn relative">
      <button @click="emitClose"
        class="absolute top-3 right-3 text-gray-500 text-2xl hover:text-gray-700 cursor-pointer">✕</button>

      <h2 class="text-xl font-semibold mb-4">
        {{ category ? 'Edit' : 'Add' }} Category
      </h2>

      <input 
        v-model="localForm.name" 
        placeholder="Category Name" 
        class="input-field w-full mb-4"
      />

      <div class="flex justify-end gap-3">
        <button @click="emitClose" class="btn-cancel cursor-pointer">Cancel</button>
        <button @click="handleSave" class="btn-save cursor-pointer">
          {{ category ? 'Update' : 'Add' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { toast } from "vue-sonner";

const props = defineProps({
  show: Boolean,
  category: { type: Object, default: null },
});

const emit = defineEmits(["close", "save"]);

const localForm = ref({ id: null, name: "" });

// Sync category prop with localForm
watch(
  () => props.category,
  (val) => {
    localForm.value.id = val ? val.id : null;
    localForm.value.name = val ? val.name : "";
  },
  { immediate: true }
);

const emitClose = () => {
  emit("close");
  localForm.value = { id: null, name: "" }; // reset
};

const handleSave = () => {
  if (!localForm.value.name.trim()) {
    toast.warning("Category name is required");
    return;
  }

  // ✅ Validation: only allow letters and spaces
  const nameRegex = /^[A-Za-z\s]+$/;
  if (!nameRegex.test(localForm.value.name)) {
    toast.error("Category name must contain only letters and spaces");
    return;
  }

  emit("save", {
    id: localForm.value.id,
    name: localForm.value.name.trim(),
  });
  emitClose();
};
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
</style>
