// utils/role-access.js
export const roleAccess = {
  '/user/audit-logs': ['ICT MANAGER'],
  '/user/categories': ['ICT OFFICER', 'ICT MANAGER'],
  '/user/dashboard': ['ICT STAFF', 'ICT OFFICER', 'ICT MANAGER'],
  '/user/assets': ['ICT STAFF', 'ICT OFFICER', 'ICT MANAGER'],
  '/user/checkin-checkout': ['ICT STAFF', 'ICT OFFICER', 'ICT MANAGER'],
  '/user/dashboard': ['ICT STAFF', 'ICT OFFICER', 'ICT MANAGER'],
  '/user/maintenance': ['ICT STAFF', 'ICT OFFICER', 'ICT MANAGER'],
  '/settings': ['ICT STAFF', 'ICT OFFICER', 'ICT MANAGER'],
  '/user/user-management': ['ICT MANAGER'],
  '/user/departments': ['ICT MANAGER'],
  
  // add more as needed
}

export function canAccess(path, role) {
  const allowedRoles = roleAccess[path]
  return !allowedRoles || allowedRoles.includes(role)
}
