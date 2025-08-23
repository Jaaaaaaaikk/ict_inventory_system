import { getPool } from '../../db.js'
import { readBody, getCookie } from 'h3'
import jwt from 'jsonwebtoken'

export default defineEventHandler(async (event) => {
  try {
    const token = getCookie(event, 'access_token')
    if (!token) return { success: false, message: 'Unauthorized: No token' }

    jwt.verify(token, process.env.JWT_SECRET)

    const { id } = event.context.params
    const body = await readBody(event)

    if (!body.name) return { success: false, message: 'Category name is required' }

    const pool = await getPool()
    await pool.query('UPDATE categories SET name = ? WHERE id = ?', [body.name, id])

    return { success: true, message: 'Category updated' }
  } catch (err) {
    return { success: false, message: err.message }
  }
})
