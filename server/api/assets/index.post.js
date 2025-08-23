import { getPool } from '../../db.js' 
import { getCookie, readBody } from 'h3'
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

    const body = await readBody(event)
    const {
      asset_tag,
      serial_number,
      name,
      category_id,
      status_id,
      current_holder_department_id, // department/location
      condition_id,
      purchase_date,
      warranty_expiry,
    } = body

    const pool = await getPool()

    // Insert asset (no holder name anymore)
    await pool.query(
      `INSERT INTO assets 
       (asset_tag, serial_number, name, category_id, status_id, current_holder_department_id, condition_id, purchase_date, warranty_expiry, created_by) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        asset_tag,
        serial_number,
        name,
        category_id,
        status_id,
        current_holder_department_id || null,
        condition_id,
        purchase_date || null,
        warranty_expiry || null,
        decoded.id,
      ]
    )

    return { success: true, message: 'Asset added successfully' }
  } catch (err) {
    console.error('Error adding asset:', err)
    return { success: false, message: 'Failed to add asset' }
  }
})
