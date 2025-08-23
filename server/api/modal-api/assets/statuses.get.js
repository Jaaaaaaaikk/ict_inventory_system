import { getPool } from '../../../db.js'

export default defineEventHandler(async () => {
  const pool = await getPool()
  const [rows] = await pool.query('SELECT id, name FROM asset_statuses')
  return { success: true, data: rows }
})
