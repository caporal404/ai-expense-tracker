import "dotenv/config";

import { readFile } from "node:fs/promises";
import pool from "../db.js";

const schemaPath = new URL("../sql/schema.sql", import.meta.url);
const resetRequested = process.argv.slice(2).includes("--reset");
const unexpectedArguments = process.argv
	.slice(2)
	.filter((argument) => argument !== "--reset");

if (unexpectedArguments.length > 0) {
	console.error(`Unknown argument(s): ${unexpectedArguments.join(", ")}`);
	console.error("Usage: npm run migrate [-- --reset]");
	process.exit(1);
} 

let client;

try {
  const schema = await readFile(schemaPath, "utf8");
  client = await pool.connect();

  await client.query("BEGIN");

  if (resetRequested) {
    await client.query(`
      DROP TABLE IF EXISTS
        ai_insights,
        budgets,
        transactions,
        categories,
        users
      CASCADE
    `);
    console.log("Existing schema tables dropped.");
  }

  await client.query(schema);
  await client.query("COMMIT");

  console.log(
    resetRequested
      ? "Database reset and schema applied successfully."
      : "Schema applied successfully.",
  );
} catch (error) {
  if (client) {
    await client.query("ROLLBACK").catch(() => {});
  }

  console.error("Migration failed:", error.message);
  process.exitCode = 1;
} finally {
  client?.release();
  await pool.end();
}

