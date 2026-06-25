import { pool } from "../config/db.js";

const addMultipleColumns = `
    DO $$
    BEGIN
        IF NOT EXISTS (
              SELECT 1
              FROM pg_type
              WHERE typname = 'status'
          ) THEN
              CREATE TYPE status AS ENUM('available', 'hidden', 'disabled');CREATE TYPE status AS ENUM('available', 'hidden', 'disabled');
        ENDIF;
    END $$;
    

    ALTER TABLE quests
    ADD COLUMN IF NOT EXISTS status STATUS NOT NULL DEFAULT 'available';

    ALTER TABLE quests
    ADD COLUMN IF NOT EXISTS created_at TIMESTAMP NOT NULL DEFAULT NOW();

    ALTER TABLE quests
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP NOT NULL DEFAULT NOW();
`;

try {
  const result = await pool.query(addMultipleColumns);
  console.log(result);
} catch (error) {
  console.error("Failed to add multiple columns in quests:", error);
} finally {
  await pool.end();
}
