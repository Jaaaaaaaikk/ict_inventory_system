import { getPool } from '../../db.js'
import jwt from 'jsonwebtoken'
import { getCookie } from 'h3'

export default defineEventHandler(async (event) => {
  try {
    // 🔑 Validate JWT from cookie
    const token = getCookie(event, 'access_token')
    if (!token) {
      throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
    }

    let decoded
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
      throw createError({ statusCode: 403, statusMessage: 'Invalid token' })
    }

    // ✅ Only ICT Manager can access
    if (decoded.user_role !== 'ICT MANAGER') {
      throw createError({ statusCode: 403, statusMessage: 'Access denied' })
    }

    const pool = await getPool()

    // Fetch all users
    const [rows] = await pool.query(
      `SELECT id, username, first_name, middle_name, last_name, role_name 
       FROM users 
       ORDER BY created_at DESC`
    )

    return rows
  } catch (err) {
    console.error('Error loading users:', err)
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
    })
  }
})
