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

    const id = event.context.params.id
    const body = await readBody(event)

    const {
      asset_tag, serial_number, name, category_id, status_id,
      current_holder_department_id, current_holder_name,
      condition_id, purchase_date, warranty_expiry
    } = body

    const pool = await getPool()
    await pool.query(
      `UPDATE assets SET asset_tag=?, serial_number=?, name=?, category_id=?, status_id=?, 
       current_holder_department_id=?, current_holder_name=?, condition_id=?, 
       purchase_date=?, warranty_expiry=? WHERE id=?`,
      [asset_tag, serial_number, name, category_id, status_id,
        current_holder_department_id, current_holder_name, condition_id,
        purchase_date, warranty_expiry, id]
    )

    return { success: true, message: 'Asset updated successfully' }
  } catch (err) {
    console.error('Error updating asset:', err)
    return { success: false, message: 'Failed to update asset' }
  }
})
