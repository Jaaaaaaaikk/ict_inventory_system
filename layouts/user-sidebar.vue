<template>
  <div class="sidebar-layout">
    <!-- Sidebar -->
    <aside class="sidebar">
      <!-- Header -->
      <div class="sidebar-header">
        <h2>📦 ICT Inventory</h2>
      </div>

      <!-- Navigation -->
      <nav class="sidebar-nav">
        <ul v-if="!isLoading && userRole">
          <li v-for="link in filteredLinks" :key="link.path">
            <NuxtLink :to="link.path">{{ link.label }}</NuxtLink>
          </li>
        </ul>
        <p v-else class="text-gray-400 text-sm">Loading menu...</p>
      </nav>

      <!-- Footer -->
      <div class="sidebar-footer">
        <button @click="logout">🚪 Logout</button>
      </div>
    </aside>

    <!-- Main content -->
    <main class="main-content">
      <slot />
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue-sonner'
import { canAccess } from '@/utils/role-access'

const router = useRouter()
const user = useState('user', () => null)

// Fetch user **SSR-friendly** (runs on server and client)
const { data: userData, pending, error } = await useFetch('/api/auth/cookie', {
  server: true
})

if (userData.value?.user) {
  // Store a plain JS object in Nuxt state
  user.value = { ...userData.value.user }
}

// Loading state
const isLoading = computed(() => pending.value)

// Current role
const userRole = computed(() => user.value?.role_name || null)

// Sidebar links
const allLinks = [
  { path: '/user/dashboard', label: 'Dashboard' },
  { path: '/user/dashboard/assets', label: 'Assets' },
  { path: '/user/dashboard/categories', label: 'Categories' },
  { path: '/user/dashboard/checkin-checkout', label: 'Check-In/Out' },
  { path: '/user/dashboard/maintenance', label: 'Maintenance' },
  { path: '/user/dashboard/audit-logs', label: 'Audit Logs' },
  { path: '/settings', label: 'Settings' },
]

// Filter links based on role
const filteredLinks = computed(() => {
  if (!userRole.value) return []
  return allLinks.filter(link => canAccess(link.path, userRole.value))
})

// Logout
const logout = async () => {
  await $fetch('/api/auth/logout', { method: 'POST' })
  user.value = null
  toast.success('Logged out')
  router.push('/user/login')
}
</script>


<style scoped>
.sidebar-layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 240px;
  background: #1e1e2f;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem 1rem;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);
}

.sidebar-header h2 {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  font-weight: 700;
}

.sidebar-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-nav li {
  margin-bottom: 1rem;
}

.sidebar-nav a {
  display: block;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  color: #ffffff;
  text-decoration: none;
  transition: background 0.2s ease;
}

.sidebar-nav a:hover {
  background: #3e3e55;
}

.sidebar-nav a.router-link-exact-active {
  background: #eebbc3;
  color: #1e1e2f;
  font-weight: bold;
}

.sidebar-footer {
  position: sticky;
  bottom: 0;
  margin-top: auto; /* optional spacing */
}

.sidebar-footer button {
  width: 100%;
  padding: 0.75rem 1rem;
  background: #f44336;
  border: none;
  color: #fff;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.sidebar-footer button:hover {
  background: #d32f2f;
}

.main-content {
  flex: 1;
  background: #f4f4f4;
  padding: 2rem;
}
</style>
