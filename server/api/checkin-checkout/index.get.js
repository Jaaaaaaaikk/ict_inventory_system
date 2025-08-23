import { getPool } from "../../db.js";
import { getCookie } from "h3";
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

    const query = getQuery(event);
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 10;
    const offset = (page - 1) * limit;

    const pool = await getPool();

    // Get total count for pagination
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total 
       FROM checkin_checkout_logs 
       WHERE is_deleted = 0`
    );

    // Fetch paginated logs
    const [rows] = await pool.query(
      `SELECT 
      logs.id,
      a.asset_tag,
      a.name AS asset_name,
      logs.action,
      u.username AS performed_by,
      d.name AS assigned_to,      -- department name
      c.name AS condition_name,
      logs.timestamp
   FROM checkin_checkout_logs AS logs
   JOIN assets a ON logs.asset_id = a.id
   JOIN users u ON logs.performed_by = u.id
   LEFT JOIN departments d ON logs.assigned_to_id = d.id
   LEFT JOIN conditions c ON logs.condition_id = c.id
   WHERE logs.is_deleted = 0
   ORDER BY logs.timestamp DESC
   LIMIT ? OFFSET ?`,
      [limit, offset]
    );

    return { success: true, data: rows, total, page, limit };
  } catch (err) {
    console.error(err);
    return { success: false, message: "Server error" };
  }
});
