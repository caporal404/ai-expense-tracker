import { Pool, types } from "pg"
import "dotenv/config"

// Convert DATE columns (OID 1082) to plain 'YYYY-MM-DD' strings instead of JS Date
types.setTypeParser(1082, val => val)

if(!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not configured")
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: process.env.NODE_ENV === "production"
    ? true
    : false
  }
})

pool.on("connect", () => {
  console.log("Connected to Postgres DB")
})

pool.on("error", err => {
  console.error("Unexpected Postgres error: ", err)
  process.exit(1)
})

export default pool