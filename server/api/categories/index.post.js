import { getPool } from '../../db.js'
import { readBody, getCookie } from 'h3'
import jwt from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
  try {
    const token = getCookie(event, 'access_token')
    if (!token) return { success: false, message: 'Unauthorized: No token' }

    jwt.verify(token, process.env.JWT_SECRET)

    const body = await readBody(event)
    if (!body.name) return { success: false, message: 'Category name is required' }

    const pool = await getPool()
    const [result] = await pool.query(
      'INSERT INTO categories (name) VALUES (?)',
      [body.name]
    )

    return { success: true, data: { id: result.insertId, name: body.name } }
  } catch (err) {
    return { success: false, message: err.message }
  }
})
