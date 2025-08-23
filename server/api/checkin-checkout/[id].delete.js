import { getPool } from '../../db.js'
import { readBody, getCookie } from 'h3'
import jwt from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
  try {
    const token = getCookie(event, 'access_token')
    if (!token) return { success: false, message: 'Unauthorized: No token' }

    let decoded
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
      return { success: false, message: 'Unauthorized: Invalid token' }
    }

    const { id } = await readBody(event)
    if (!id) return { success: false, message: 'Missing log ID' }

    const pool = await getPool()
    await pool.query(
      `UPDATE checkin_checkout_logs SET is_deleted = 1 WHERE id = ?`,
      [id]
    )

    return { success: true, message: 'Log deleted successfully (soft delete)' }
  } catch (err) {
    console.error(err)
    return { success: false, message: 'Server error' }
  }
})
