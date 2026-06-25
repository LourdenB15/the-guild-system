import { pool } from "../config/db.js";

const renameXpColumn = `
    ALTER TABLE quests
    RENAME COLUMN xp TO reward_xp;
`;

try {
  const result = await pool.query(renameXpColumn);
  console.log(result.command);
} catch (error) {
  console.error("Failed to rename xp column in quests:", error);
} finally {
  await pool.end();
}
