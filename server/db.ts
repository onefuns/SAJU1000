import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "../shared/schema.js";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  console.error("FATAL: DATABASE_URL is not set — check Vercel environment variables");
}

const DATABASE_URL = process.env.DATABASE_URL ?? "";

console.log("Connecting to database...", DATABASE_URL ? "URL found" : "URL MISSING");

// Enable SSL for production (Supabase)
const ssl = process.env.NODE_ENV === "production"
  ? { rejectUnauthorized: false }
  : undefined;

const pool = new Pool({
  connectionString: DATABASE_URL || undefined,
  connectionTimeoutMillis: 10000,
  idleTimeoutMillis: 30000,
  max: 5,
  ssl,
});

pool.on('error', (err) => {
  console.error('Unexpected database pool error:', err);
});

pool.on('connect', () => {
  console.log('Database pool connected successfully');
});

export const db = drizzle(pool, { schema });

export async function testDatabaseConnection(): Promise<boolean> {
  try {
    const client = await pool.connect();
    await client.query('SELECT 1');
    client.release();
    console.log('Database connection test passed');
    return true;
  } catch (error) {
    console.error('Database connection test failed:', error);
    return false;
  }
}
