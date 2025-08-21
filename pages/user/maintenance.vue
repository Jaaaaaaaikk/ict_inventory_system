<template>
    <div class="p-8 space-y-6">
        <!-- Header -->
        <div class="flex justify-between items-center">
            <h1 class="text-2xl font-bold text-gray-900">Maintenance Logs</h1>
            <button @click="openAddModal"
                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer">
                + Add Maintenance
            </button>
        </div>

        <!-- Maintenance Logs Table -->
        <div class="overflow-x-auto bg-white rounded-lg shadow border border-gray-300">
            <table class="min-w-max w-full divide-y divide-gray-200">
                <thead class="bg-gray-100 text-gray-800">
                    <tr>
                        <th class="px-4 py-2 text-left">Asset</th>
                        <th class="px-4 py-2 text-left">Date</th>
                        <th class="px-4 py-2 text-left">Issue</th>
                        <th class="px-4 py-2 text-left">Action Taken</th>
                        <th class="px-4 py-2 text-left">Performed By</th>
                        <th class="px-4 py-2 text-left">Remarks</th>
                        <th class="px-4 py-2 text-left">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                    <tr v-for="log in logs" :key="log.id" class="hover:bg-gray-50 transition">
                        <td class="px-4 py-2 font-medium text-gray-700">{{ log.asset_tag }}</td>
                        <td class="px-4 py-2 text-gray-600">{{ log.date }}</td>
                        <td class="px-4 py-2 text-gray-700">{{ log.issue }}</td>
                        <td class="px-4 py-2 text-gray-600">{{ log.action_taken }}</td>
                        <td class="px-4 py-2 text-gray-700">{{ log.performed_by_name }}</td>
                        <td class="px-4 py-2 text-gray-600">{{ log.remarks || '-' }}</td>
                        <td class="px-4 py-2 flex gap-2">
                            <button @click="editLog(log)"
                                class="px-2 py-1 rounded border border-yellow-400 text-yellow-600 hover:bg-yellow-100 transition cursor-pointer">Edit</button>
                            <button @click="deleteLog(log.id)"
                                class="px-2 py-1 rounded border border-red-500 text-red-600 hover:bg-red-100 transition cursor-pointer">Delete</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- Add/Edit Modal Component -->
        <MaintenanceModal v-if="showModal" :log="selectedLog" @close="closeModal" @saved="refreshLogs" />
    </div>
</template>

<script setup>
definePageMeta({ layout: 'user-sidebar' })
import { ref } from 'vue'
import MaintenanceModal from '@/components/reusable/add-maintenance-modal.vue'
import { toast } from 'vue-sonner'

const logs = ref([
    {
        id: 1,
        asset_tag: 'ICT-001',
        date: '2025-08-20',
        issue: 'Battery not charging',
        action_taken: 'Replaced battery',
        performed_by_name: 'Jane Smith',
        remarks: ''
    }
])

const showModal = ref(false)
const selectedLog = ref(null)

const openAddModal = () => { selectedLog.value = null; showModal.value = true }
const editLog = (log) => { selectedLog.value = { ...log }; showModal.value = true }
const closeModal = () => { showModal.value = false; selectedLog.value = null }
const refreshLogs = () => { showModal.value = false; /* fetch latest logs */ }

const deleteLog = (id) => { toast.info(`Delete log ${id} (implement API)`) }
</script>
