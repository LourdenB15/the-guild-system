import {
  createUser,
  findUserByEmail,
  findUserById,
} from "./src/repositories/auth.repositories.js";
import { register, login, getProfile } from "./src/services/auth.services.js";
import {
  getAvailableQuests,
  acceptQuest,
} from "./src/repositories/quest.repositories.js";

try {
  const result = await getAvailableQuests(
    "962d10aa-89a1-4aea-85c1-4cdb647f2d27",
  );
  console.log("Test is successful!");
  console.log(result);
} catch (error) {
  console.error("Error:", error);
} finally {
  process.exit();
}
