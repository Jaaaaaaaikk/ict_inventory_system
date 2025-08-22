import { getPool } from '../../db.js'
import { getCookie } from 'h3'
import jwt from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
  try {
    const token = getCookie(event, 'access_token')
    if (!token) {
      return { success: false, message: 'Unauthorized: No token provided' }
    }

    let decoded
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
      return { success: false, message: 'Unauthorized: Invalid token' }
    }

    const body = await readBody(event)
    const { id } = body

    if (!id) {
      return { success: false, message: 'Department ID is required' }
    }

    const pool = await getPool()
    // 🔹 Instead of DELETE, we just mark as deleted
    await pool.query('UPDATE departments SET is_deleted = 1 WHERE id = ?', [id])

    return { success: true, message: 'Department soft-deleted successfully' }
  } catch (error) {
    console.error(error)
    return { success: false, message: 'Failed to delete department' }
  }
})
