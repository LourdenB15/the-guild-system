import { pool } from "../config/db.js";

const seedQuests = `
    INSERT INTO quests(title,reward_xp)
    VALUES
        ('Complete Your First Quest', 50.00),
        ('Train for 30 Minutes', 75.00),
        ('Defeat a Practice Challenge', 100.00),
        ('Help Another Guild Member', 80.00),
        ('Finish a Daily Task', 60.00),
        ('Submit a Weekly Report', 120.00),
        ('Review Your Progress', 40.00),
        ('Complete a Boss Challenge', 250.00),
        ('Join a Guild Activity', 90.00),
        ('Reach a New Milestone', 150.00);
`;

try {
  const result = await pool.query(seedQuests);
  console.log(result);
} catch (error) {
  console.error("Failed to seed quests:", error);
} finally {
  await pool.end();
}
