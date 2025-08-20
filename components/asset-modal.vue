<template>
  <div class="modal-backdrop">
    <div class="modal">
      <h2>Add/Edit Asset</h2>
      <form @submit.prevent="save">
        <input v-model="asset.asset_tag" placeholder="Asset Tag" required />
        <input v-model="asset.name" placeholder="Name" required />
        <input v-model="asset.serial_number" placeholder="Serial Number" />
        <input v-model="asset.location" placeholder="Location" />
        <input v-model="asset.assigned_to" placeholder="Assigned To" />
        <input v-model="asset.condition" placeholder="Condition" />
        <input type="date" v-model="asset.purchase_date" placeholder="Purchase Date" />
        <button type="submit">Save</button>
        <button type="button" @click="$emit('close')">Cancel</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const asset = ref({
  asset_tag: '', name: '', serial_number: '', location: '', assigned_to: '', condition: '', purchase_date: ''
})
function save() { /* Save logic */ }
</script>

<style scoped>
.modal-backdrop { position: fixed; inset: 0; background: #0008; display: flex; align-items: center; justify-content: center; }
.modal { background: #fff; padding: 2rem; border-radius: 8px; min-width: 320px; }
form { display: flex; flex-direction: column; gap: 1rem; }
</style>