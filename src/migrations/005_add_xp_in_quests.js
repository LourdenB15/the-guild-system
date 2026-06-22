import {pool} from '../config/db.js';

const addXpColumn = `
    ALTER TABLE quests
    ADD COLUMN xp NUMERIC(10,2) NOT NULL;
`

try {
    const result = await pool.query(addXpColumn);
    console.log(result.command);
} catch (error) {
    console.error("Failed to add \"xp\" column in quests:", error);
} finally {
    await pool.end();
}