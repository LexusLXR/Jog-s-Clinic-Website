import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { pool } from "./db.js";

const schemaPath = fileURLToPath(new URL("./schema.sql", import.meta.url));

try {
  const sql = await readFile(schemaPath, "utf8");
  await pool.query(sql);
  console.log("Database schema applied successfully.");
} catch (error) {
  console.error("Migration failed:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}