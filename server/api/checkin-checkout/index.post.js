import { getPool } from "../../db.js";
import { readBody, getCookie } from "h3";
import jwt from "jsonwebtoken";

export default defineEventHandler(async (event) => {
  try {
    const token = getCookie(event, "access_token");
    if (!token) return { success: false, message: "Unauthorized: No token" };

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return { success: false, message: "Unauthorized: Invalid token" };
    }

    const {
      asset_tag,
      action,
      performed_by,
      assigned_to, // <-- this is department ID from frontend
      condition_id,
      timestamp,
    } = await readBody(event);

    console.log('condition_id', condition_id);

    console.log('asset_tag', asset_tag);
    if (!asset_tag || !action || !performed_by || !condition_id) {
      return { success: false, message: "Missing required fields" };
    }

    const pool = await getPool();

    // Get asset ID from asset_tag
    const [assetRows] = await pool.query(
      `SELECT id FROM assets WHERE id = ? LIMIT 1`,
      [asset_tag]
    );
    if (assetRows.length === 0) return { success: false, message: "Asset not found" };
    const asset_id = assetRows[0].id;

    // Insert log with assigned_to_id
    await pool.query(
      `INSERT INTO checkin_checkout_logs 
      (asset_id, action, performed_by, assigned_to_id, condition_id, timestamp) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [asset_id, action, performed_by, assigned_to || null, condition_id, timestamp]
    );

    // Update asset status and current_holder_department_id
    if (action === "Check-Out") {
      const [statusRows] = await pool.query(
        `SELECT id FROM asset_statuses WHERE name = 'In Use' LIMIT 1`
      );
      const inUseStatusId = statusRows[0]?.id || null;
      if (inUseStatusId) {
        await pool.query(
          `UPDATE assets 
           SET status_id = ?, current_holder_department_id = ? 
           WHERE id = ?`,
          [inUseStatusId, assigned_to, asset_id]
        );
      }
    } else if (action === "Check-In") {
      const [statusRows] = await pool.query(
        `SELECT id FROM asset_statuses WHERE name = 'In Storage' LIMIT 1`
      );
      const inStorageStatusId = statusRows[0]?.id || null;
      if (inStorageStatusId) {
        await pool.query(
          `UPDATE assets 
           SET status_id = ?, current_holder_department_id = NULL 
           WHERE id = ?`,
          [inStorageStatusId, asset_id]
        );
      }
    }

    return { success: true, message: "Log added successfully" };
  } catch (err) {
    console.error(err);
    return { success: false, message: "Server error" };
  }
});
