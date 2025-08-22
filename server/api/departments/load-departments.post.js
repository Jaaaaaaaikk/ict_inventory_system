import { getPool } from "../../db.js";
import jwt from "jsonwebtoken";
import { getCookie } from "h3";

export default defineEventHandler(async (event) => {
  try {
    // 🔹 1. Check for cookie
    const token = getCookie(event, "access_token");
    if (!token) {
      return { success: false, message: "Unauthorized: No token provided" };
    }

    // 🔹 2. Verify JWT
    try {
      jwt.verify(token, process.env.JWT_SECRET); // make sure JWT_SECRET is in .env
    } catch (err) {
      return { success: false, message: "Unauthorized: Invalid token" };
    }

    // 🔹 3. Fetch departments if valid
    const pool = await getPool();
    const [rows] = await pool.query(
      "SELECT id, name FROM departments WHERE is_deleted = 0 ORDER BY name ASC"
    );

    return { success: true, departments: rows };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to load departments" };
  }
});
