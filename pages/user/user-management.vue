<template>
    <div class="p-6 space-y-6">
        <!-- Header -->
        <div class="flex items-center justify-between">
            <h1 class="text-2xl font-bold text-gray-800">👥 User Management</h1>
            <button @click="loadUsers"
                class="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow cursor-pointer">
                <RefreshCw class="w-5 h-5" />
                Refresh
            </button>

        </div>

        <!-- Active Users -->
        <section class="bg-white rounded-2xl shadow p-6">
            <h2 class="text-lg font-semibold text-gray-700 mb-4">✅ Active Users</h2>
            <table class="w-full border-collapse">
                <thead>
                    <tr class="bg-gray-100 text-left">
                        <th class="p-3">Username</th>
                        <th class="p-3">Full Name</th>
                        <th class="p-3">Role</th>
                        <th class="p-3">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="user in activeUsers" :key="user.id" class="border-b hover:bg-gray-50">
                        <td class="p-3">{{ user.username }}</td>
                        <td class="p-3">{{ user.first_name }} {{ user.middle_name }} {{ user.last_name }}</td>
                        <td class="p-3">
                            <select v-model="user.role_name" @change="updateRole(user.id, user.role_name)"
                                class="border rounded-lg p-1">
                                <option value="ICT STAFF">ICT Staff</option>
                                <option value="ICT OFFICER">ICT Officer</option>
                                <option value="ICT MANAGER">ICT Manager</option>
                            </select>
                        </td>
                        <td class="p-3">
                            <button @click="deactivateUser(user.id)"
                                class="text-red-600 hover:underline cursor-pointer">
                                Deactivate
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </section>

        <!-- Pending Users -->
        <section class="bg-white rounded-2xl shadow p-6">
            <h2 class="text-lg font-semibold text-gray-700 mb-4">🕒 Pending Users</h2>
            <table class="w-full border-collapse">
                <thead>
                    <tr class="bg-gray-100 text-left">
                        <th class="p-3">Username</th>
                        <th class="p-3">Full Name</th>
                        <th class="p-3">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="user in pendingUsers" :key="user.id" class="border-b hover:bg-gray-50">
                        <td class="p-3">{{ user.username }}</td>
                        <td class="p-3">{{ user.first_name }} {{ user.last_name }}</td>
                        <td class="p-3 space-x-2">
                            <button @click="approveUser(user.id)"
                                class="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer">
                                Approve
                            </button>
                            <button @click="rejectUser(user.id)"
                                class="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 cursor-pointer">
                                Reject
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </section>
    </div>
</template>

<script setup>
definePageMeta({ layout: "user-sidebar" })
import { ref, onMounted } from "vue"
import { RefreshCw } from "lucide-vue-next"

const activeUsers = ref([])
const pendingUsers = ref([])

// ✅ Fetch users from backend
const loadUsers = async () => {
    try {
        const res = await fetch("/api/ict-manager/load-users")
        const data = await res.json()

        activeUsers.value = data.filter((u) => u.role_name !== null)
        pendingUsers.value = data.filter((u) => u.role_name === null)
    } catch (err) {
        console.error("Error loading users:", err)
    }
}

// ✅ Update role of user
const updateRole = async (id, role) => {
    await fetch(`/api/users/${id}/role`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role_name: role }),
    })
    loadUsers()
}

// ✅ Deactivate user
const deactivateUser = async (id) => {
    await fetch(`/api/users/${id}/deactivate`, { method: "PUT" })
    loadUsers()
}

// ✅ Approve user (set default role ICT STAFF)
const approveUser = async (id) => {
    await fetch(`/api/users/${id}/approve`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role_name: "ICT STAFF" }),
    })
    loadUsers()
}

// ✅ Reject user
const rejectUser = async (id) => {
    await fetch(`/api/users/${id}/reject`, { method: "DELETE" })
    loadUsers()
}

onMounted(() => {
    loadUsers()
})
</script>
