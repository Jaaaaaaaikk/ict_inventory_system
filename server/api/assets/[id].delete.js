import { getPool } from '../../db.js'
import { getCookie } from 'h3'
import jwt from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
  try {
    const token = getCookie(event, 'access_token')
    if (!token) return { success: false, message: 'Unauthorized: No token' }

    let decoded
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch {
      return { success: false, message: 'Unauthorized: Invalid token' }
    }

    const id = event.context.params.id

    const pool = await getPool()
    await pool.query(`UPDATE assets SET is_deleted = 1 WHERE id = ?`, [id])

    return { success: true, message: 'Asset deleted (soft) successfully' }
  } catch (err) {
    console.error('Error deleting asset:', err)
    return { success: false, message: 'Failed to delete asset' }
  }
})
