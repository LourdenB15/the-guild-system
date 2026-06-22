import {pool} from '../config/db.js';

const dropCompletedColumn =  `
    ALTER TABLE quests
    DROP COLUMN IF EXISTS completed;
`

try {
    const result = await pool.query(dropCompletedColumn);
    console.log(result.command);
} catch (error) {
    console.error("Failed to remove \"completed\" column from quests:", error);
} finally {
    await pool.end();
}