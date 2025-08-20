import { canAccess } from '~/utils/role-access'

export default defineNuxtRouteMiddleware(async (to) => {
  const publicPages = ['/user/login', '/user/signup', '/user/pending-role']
  let user = null

  if (process.client) {
    const res = await $fetch('/api/auth/me')
    const authenticated = res.authenticated
    user = res.user

    // Not logged in → restrict access
    if (!authenticated && !publicPages.includes(to.path)) {
      return navigateTo('/user/login')
    }

    // Logged in but tries to access login/signup again
    if (authenticated && ['/user/login', '/user/signup'].includes(to.path)) {
      return navigateTo('/user/dashboard')
    }

    // Logged in BUT no role yet
    if (authenticated && !user?.role_name) {
      if (to.path !== '/user/pending-role') {
        return navigateTo('/user/pending-role')
      }
      return // Allow access to /user/pending-role
    }

    // Logged in and has a role → block access to pending-role
    if (user?.role_name && to.path === '/user/pending-role') {
      return navigateTo('/user/dashboard')
    }

    // ✅ Role-based access
    if (!canAccess(to.path, user?.role_name)) {
      return navigateTo('/user/dashboard') // Or to a 403 page
    }

  } else {
    // SSR fallback – just basic protection for now
    const cookieStr = useRequestHeaders(['cookie']).cookie || ''
    const hasToken = cookieStr.includes('access_token=')

    if (!hasToken && !publicPages.includes(to.path)) {
      return navigateTo('/user/login')
    }

    if (hasToken && ['/user/login', '/user/signup'].includes(to.path)) {
      return navigateTo('/user/dashboard')
    }
  }
})
