import { getCookie } from "h3";
import jwt from "jsonwebtoken";
import { getPool } from "../../db.js";

export default defineEventHandler(async (event) => {
  try {
    const token = getCookie(event, "access_token");
    if (!token) {
      throw createError({
        statusCode: 401,
        statusMessage: "Not authenticated",
      });
    }

    // Decode token to get user ID
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const userId = payload.user_id;

    const pool = getPool();
    const [rows] = await pool.query(
      `SELECT id, username, first_name, middle_name, last_name, role_name
       FROM users
       WHERE id = ? LIMIT 1`,
      [userId]
    );

    if (!rows.length) {
      throw createError({ statusCode: 404, statusMessage: "User not found" });
    }

    return { user: rows[0] };
  } catch (error) {
    console.error("Error fetching user profile:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to fetch user profile",
    });
  }
});
