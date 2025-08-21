<template>
  <div class="sidebar-layout">
    <!-- Sidebar -->
    <aside class="sidebar">
      <!-- Header -->
      <div class="sidebar-header flex items-center gap-2">
        <Package class="w-6 h-6 text-pink-400" />
        <h2 class="text-lg font-bold">ICT Inventory</h2>
      </div>

      <!-- Navigation -->
      <nav class="sidebar-nav mt-6">
        <ul v-if="!isLoading && userRole">
          <li v-for="link in filteredLinks" :key="link.path">
            <NuxtLink :to="link.path" class="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors" :class="{
              'bg-pink-200 text-gray-900 font-semibold': $route.path === link.path,
              'text-gray-200 hover:bg-gray-700': $route.path !== link.path
            }">
              <component :is="link.icon" class="w-5 h-5" />
              <span>{{ link.label }}</span>
            </NuxtLink>
          </li>
        </ul>
        <p v-else class="text-gray-400 text-sm">Loading menu...</p>
      </nav>

      <!-- Footer -->
      <div class="sidebar-footer">
        <button @click="logout" class="flex justify-center items-center gap-2 w-full px-5 py-2 rounded-lg 
           bg-red-500 text-white hover:bg-red-600 transition-colors cursor-pointer">
          <LogOut class="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>

    <!-- Main layout wrapper -->
    <div class="flex flex-col flex-1 min-h-screen">
      <!-- Main content -->
      <main class="flex-1 bg-gray-50 p-6">
        <slot />
      </main>

      <!-- Global footer -->
      <AppFooter />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { toast } from 'vue-sonner'
import { canAccess } from '@/utils/role-access'
import AppFooter from '@/components/reusable/footer.vue'

// lucide icons
import {
  Package,
  Home,
  Boxes,
  RefreshCcw,
  Wrench,
  ListChecks,
  Layers,
  Building2,
  Settings,
  LogOut
} from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const user = useState('user', () => null)

// Fetch user **SSR-friendly**
const { data: userData, pending } = await useFetch('/api/auth/cookie', {
  server: true
})

if (userData.value?.user) {
  user.value = { ...userData.value.user }
}

// Loading state
const isLoading = computed(() => pending.value)

// Current role
const userRole = computed(() => user.value?.role_name || null)

// Sidebar links with icons
const allLinks = [
  { path: '/user/dashboard', label: 'Dashboard', icon: Home },
  { path: '/user/assets', label: 'Assets', icon: Boxes },
  { path: '/user/checkin-checkout', label: 'Check-In/Out', icon: RefreshCcw },
  { path: '/user/maintenance', label: 'Maintenance', icon: Wrench },
  { path: '/user/audit-logs', label: 'Audit Logs', icon: ListChecks },
  { path: '/user/categories', label: 'Categories', icon: Layers },
  { path: '/user/departments', label: 'Departments', icon: Building2 },
  { path: '/user/user-management', label: 'Users', icon: Building2 },
  { path: '/settings', label: 'Settings', icon: Settings }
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

.sidebar-header {
  margin-bottom: 1.5rem;
}

.sidebar-footer {
  position: sticky;
  bottom: 0;
  margin-top: auto;
}
</style>
