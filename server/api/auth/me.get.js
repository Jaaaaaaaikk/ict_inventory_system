import { getCookie } from 'h3'
import jwt from 'jsonwebtoken'
import { getPool } from '../../db.js'

export default defineEventHandler(async (event) => {
  const token = getCookie(event, 'access_token')
  if (!token) {
    return { authenticated: false }
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const pool = getPool()
    const [rows] = await pool.query(
      `SELECT id, username, first_name, middle_name, last_name, role_name
       FROM users
       WHERE id = ?`,
      [payload.user_id]
    )
        console.log('User found:', rows[0])
    if (!rows.length) return { authenticated: false }
    return { authenticated: true, user: rows[0] }
  } catch (e) {
    return { authenticated: false }
  }
})