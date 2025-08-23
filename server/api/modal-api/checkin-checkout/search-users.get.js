import { getPool } from '../../../db.js'

export default defineEventHandler(async () => {
  const pool = await getPool()
  const [rows] = await pool.query(`
    SELECT id, first_name, middle_name, last_name, role_name 
    FROM users 
    WHERE role_name IS NOT NULL
  `)
  return { success: true, data: rows }
})
