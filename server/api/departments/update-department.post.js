import { getPool } from '../../db.js'
import { getCookie } from 'h3'
import jwt from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
  try {
    // ✅ Verify JWT token from cookie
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

    // ✅ Parse request body
    const body = await readBody(event)
    const { id, name } = body

    if (!id || !name) {
      return { success: false, message: 'Missing department ID or name' }
    }

    // ✅ Update department in DB
    const pool = await getPool()
    const [result] = await pool.query(
      'UPDATE departments SET name = ? WHERE id = ?',
      [name, id]
    )

    if (result.affectedRows === 0) {
      return { success: false, message: 'Department not found or no changes made' }
    }

    return { success: true, message: 'Department updated successfully' }
  } catch (error) {
    console.error(error)
    return { success: false, message: 'Failed to update department' }
  }
})
