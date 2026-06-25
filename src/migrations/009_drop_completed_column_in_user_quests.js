import { pool } from "../config/db.js";

const dropCompletedColumn = `
    ALTER TABLE user_quests
    DROP COLUMN completed;
`;

try {
  const result = await pool.query(dropCompletedColumn);
  console.log(result.command);
} catch (error) {
  console.error("Failed to drop completed column in user_quests:", error);
} finally {
  await pool.end();
}
