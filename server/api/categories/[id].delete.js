import { getPool } from '../../db.js'
import { getCookie } from 'h3'
import jwt from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
  try {
    const token = getCookie(event, 'access_token')
    if (!token) return { success: false, message: 'Unauthorized: No token' }

    jwt.verify(token, process.env.JWT_SECRET)

    const { id } = event.context.params

    const pool = await getPool()
    await pool.query('UPDATE categories SET is_deleted = 1 WHERE id = ?', [id])

    return { success: true, message: 'Category deleted (soft)' }
  } catch (err) {
    return { success: false, message: err.message }
  }
})
