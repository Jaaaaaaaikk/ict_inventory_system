// server/api/users/update.put.js
import { getCookie } from "h3";
import jwt from "jsonwebtoken";
import { getPool } from "../../db.js";

export default defineEventHandler(async (event) => {
  try {
    // 🔹 Get JWT token from cookies
    const token = getCookie(event, "access_token");
    if (!token) {
      throw createError({
        statusCode: 401,
        message: "Unauthorized: No token provided",
      });
    }

    // 🔹 Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.user_id;

    // 🔹 Get body data
    const body = await readBody(event);
    const { first_name, middle_name, last_name } = body;

    if (!first_name || !last_name) {
      throw createError({
        statusCode: 400,
        message: "First and Last name are required",
      });
    }

    const pool = await getPool();

    // 🔹 Update user record
    const [result] = await pool.query(
      `UPDATE users 
       SET first_name = ?, middle_name = ?, last_name = ?, updated_at = NOW()
       WHERE id = ?`,
      [first_name, middle_name, last_name, userId]
    );

    if (result.affectedRows === 0) {
      throw createError({
        statusCode: 404,
        message: "User not found",
      });
    }

    // 🔹 Return updated data
    return {
      success: true,
      message: "Profile updated successfully",
      user: {
        id: userId,
        first_name,
        middle_name,
        last_name,
      },
    };
  } catch (err) {
    console.error("Update Profile Error:", err);
    throw createError({
      statusCode: 500,
      message: "Failed to update profile",
    });
  }
});
