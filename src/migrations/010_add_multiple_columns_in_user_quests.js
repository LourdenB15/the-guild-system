import { pool } from "../config/db.js";

const dropCompletedColumn = `
    DO $$
    BEGIN
        IF NOT EXISTS (
              SELECT 1
              FROM pg_type
              WHERE typname = 'user_quest_status'
          ) THEN
              CREATE TYPE user_quest_status AS ENUM('accepted', 'completed','failed');
        END IF;
    END $$;
    
    ALTER TABLE user_quests
    ADD COLUMN status USER_QUEST_STATUS NOT NULL DEFAULT 'accepted';

    ALTER TABLE user_quests
    ADD COLUMN accepted_at TIMESTAMP NOT NULL DEFAULT NOW();

    ALTER TABLE user_quests
    ADD COLUMN completed_at TIMESTAMP DEFAULT NULL;

    ALTER TABLE user_quests
    ADD COLUMN created_at TIMESTAMP NOT NULL DEFAULT NOW();

    ALTER TABLE user_quests
    ADD COLUMN updated_at TIMESTAMP NOT NULL DEFAULT NOW()

`;

try {
  const result = await pool.query(dropCompletedColumn);
  console.log(result);
} catch (error) {
  console.error("Failed to add multiple columns in user_quests:", error);
} finally {
  await pool.end();
}
