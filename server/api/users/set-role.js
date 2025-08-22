import { getPool } from '../../db.js'

export default defineEventHandler(async (event) => {
  try {
    const pool = getPool()

    // Fetch roles from roles table
    const [rows] = await pool.query(
      `SELECT id, role_name FROM roles ORDER BY role_name ASC`
    )

    // Return roles as array of names
    return rows.map(r => r.role_name)
  } catch (error) {
    console.error('Error fetching roles:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch roles'
    })
  }
})
