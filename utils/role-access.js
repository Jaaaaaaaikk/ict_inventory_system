// utils/role-access.js
export const roleAccess = {
  '/user/dashboard/audit-logs': ['ICT MANAGER'],
  '/user/dashboard/categories': ['ICT OFFICER', 'ICT MANAGER'],
  '/user/dashboard': ['ICT STAFF', 'ICT OFFICER', 'ICT MANAGER'],
  '/user/dashboard/assets': ['ICT STAFF', 'ICT OFFICER', 'ICT MANAGER'],
  '/user/dashboard/checkin-checkout': ['ICT STAFF', 'ICT OFFICER', 'ICT MANAGER'],
  '/user/dashboard/maintenance': ['ICT STAFF', 'ICT OFFICER', 'ICT MANAGER'],
  '/settings': ['ICT STAFF', 'ICT OFFICER', 'ICT MANAGER'],
  // add more as needed
}

export function canAccess(path, role) {
  const allowedRoles = roleAccess[path]
  return !allowedRoles || allowedRoles.includes(role)
}
