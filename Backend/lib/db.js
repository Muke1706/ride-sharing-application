import dotenv from "dotenv";
dotenv.config();

import pg from "pg";
const { Pool } = pg;

const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false
});

db.query("SELECT 1")
  .then(() => console.log("connected to DB"))
  .catch(err => console.error("DB connection error:", err));

export default db;
