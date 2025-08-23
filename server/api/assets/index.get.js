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
      `SELECT a.*, c.name AS category_name, s.name AS status_name, d.name AS department_name, cond.name AS condition_name
       FROM assets a
       LEFT JOIN categories c ON a.category_id = c.id AND c.is_deleted = 0
       LEFT JOIN asset_statuses s ON a.status_id = s.id
       LEFT JOIN departments d ON a.current_holder_department_id = d.id AND d.is_deleted = 0
       LEFT JOIN conditions cond ON a.condition_id = cond.id
       WHERE a.id IS NOT NULL`
    )

    return { success: true, data: rows }
  } catch (err) {
    console.error('Error loading assets:', err)
    return { success: false, message: 'Failed to load assets' }
  }
})
