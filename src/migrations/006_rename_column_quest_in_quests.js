import { pool } from "../config/db.js";

const renameQuestColumn = `
    ALTER TABLE quests
    RENAME COLUMN quest TO title;
`;

try {
  const result = await pool.query(renameQuestColumn);
  console.log(result.command);
} catch (error) {
  console.error("Failed to rename quest column in quests:", error);
} finally {
  await pool.end();
}
