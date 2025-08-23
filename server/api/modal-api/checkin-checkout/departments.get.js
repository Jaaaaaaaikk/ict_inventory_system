import { getPool } from '../../../db.js'

export default defineEventHandler(async () => {
  const pool = await getPool()
  const [rows] = await pool.query('SELECT id, name FROM departments WHERE is_deleted = 0')
  return { success: true, data: rows }
})
