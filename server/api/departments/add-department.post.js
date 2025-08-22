import { getPool } from "../../db.js";
import jwt from "jsonwebtoken";
import { getCookie, readBody } from "h3";

export default defineEventHandler(async (event) => {
  const token = getCookie(event, "access_token");
  if (!token) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    throw createError({ statusCode: 403, statusMessage: "Invalid token" });
  }

  const body = await readBody(event);
  const { name } = body;

  if (!name) {
    throw createError({ statusCode: 400, statusMessage: "Department name required" });
  }

  const pool = await getPool();
  const [result] = await pool.query("INSERT INTO departments (name) VALUES (?)", [name]);

  return {
    success: true,
    message: "Department added successfully",
    department: { id: result.insertId, name }
  };
});
