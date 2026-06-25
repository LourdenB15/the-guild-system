import { pool } from "../config/db.js";

export async function getAvailableQuests(user_id) {
  const result = await pool.query(
    `
            SELECT *
            FROM quests q
            WHERE q.id NOT IN 
                (SELECT quest_id FROM user_quests WHERE user_id = $1);     
        `,
    [user_id],
  );
  return result.rows;
}

export async function acceptQuest(user_id, quest_id) {
  const result = await pool.query(
    `
            INSERT INTO user_quests(user_id, quest_id)
            VALUES ($1,$2) RETURNING *;
        `,
    [user_id, quest_id],
  );
  return result.rows[0];
}
