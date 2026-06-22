import { pool } from "../config/db.js";

const createUserQuestTable = `
    CREATE TABLE IF NOT EXISTS user_quests (
        user_id UUID NOT NULL,
        quest_id UUID NOT NULL,
        completed BOOLEAN NOT NULL DEFAULT false,

        PRIMARY KEY (user_id, quest_id),

        CONSTRAINT  fk_user
            FOREIGN KEY (user_id)
            REFERENCES users(id)
            ON DELETE CASCADE,

        CONSTRAINT fk_quest
            FOREIGN KEY (quest_id)
            REFERENCES quests(id)
            ON DELETE CASCADE
    );
`;

try {
  const result = await pool.query(createUserQuestTable);
  console.log(result.command);
} catch (error) {
  console.error("Failed to create table:", error);
} finally {
  await pool.end();
}
