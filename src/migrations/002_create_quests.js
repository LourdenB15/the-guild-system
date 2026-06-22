import { pool } from "../config/db.js";

const createQuestTable = `
    CREATE TABLE IF NOT EXISTS quests (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        quest VARCHAR(254) NOT NULL,
        completed BOOLEAN NOT NULL DEFAULT false
    );
`;

try {
  const result = await pool.query(createQuestTable);
  console.log(result.command);
} catch (error) {
  console.error("Failed to create table:", error);
} finally {
  await pool.end();
}
