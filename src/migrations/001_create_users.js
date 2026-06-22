import { pool } from "../config/db.js";

const createUserTable = `
    CREATE TABLE IF NOT EXISTS users (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(254) NOT NULL,
        email VARCHAR(254) UNIQUE NOT NULL CHECK (email = LOWER(email)),
        password VARCHAR(254) NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
    );
`;

try {
  const result = await pool.query(createUserTable);
  console.log(result.command);
} catch (error) {
  console.error("Failed to create table:", error);
} finally {
  await pool.end();
}
