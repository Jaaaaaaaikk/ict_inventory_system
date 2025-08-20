<template>
  <div>
    <div class="header">
      <h1>Categories</h1>
      <button @click="showAdd = true">Add Category</button>
    </div>
    <table>
      <thead>
        <tr><th>Name</th><th>Actions</th></tr>
      </thead>
      <tbody>
        <tr v-for="cat in categories" :key="cat.id">
          <td>{{ cat.name }}</td>
          <td>
            <button>Edit</button>
            <button>Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
    <!-- Add/Edit modal can be similar to AssetModal -->
  </div>
</template>

<script setup>
definePageMeta({ layout: 'user-sidebar' })
import { ref } from 'vue'
const showAdd = ref(false)
const categories = ref([{ id: 1, name: 'Laptop' }, { id: 2, name: 'Printer' }])
</script>

<style scoped>
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
table { width: 100%; background: #fff; border-collapse: collapse; }
th, td { padding: 0.75rem; border-bottom: 1px solid #eee; }
th { background: #eebbc3; color: #232946; }
</style>