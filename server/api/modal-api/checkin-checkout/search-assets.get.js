import { getPool } from "../../../db.js";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const search = query.q?.trim();

  if (!search || search.length < 3) {
    return { success: false, message: "Enter at least 3 characters" };
  }

  try {
    const pool = await getPool();
    const [rows] = await pool.query(
      `SELECT a.id, a.asset_tag, a.condition_id, c.name AS category_name, cond.name AS condition_name
   FROM assets a
   LEFT JOIN categories c ON a.category_id = c.id
   LEFT JOIN conditions cond ON a.condition_id = cond.id
   WHERE a.asset_tag LIKE ? AND a.is_deleted = 0
   LIMIT 10`,
      [`%${search}%`]
    );
    return { success: true, data: rows };
  } catch (err) {
    console.error("Error searching assets:", err);
    return { success: false, message: "Error searching assets" };
  }
});
