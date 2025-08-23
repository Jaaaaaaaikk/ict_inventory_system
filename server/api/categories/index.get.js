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

    const pool = await getPool()
    const [rows] = await pool.query(
      'SELECT id, name FROM categories WHERE is_deleted = 0 ORDER BY id DESC'
    )

    return { success: true, data: rows }
  } catch (err) {
    return { success: false, message: err.message }
  }
})
