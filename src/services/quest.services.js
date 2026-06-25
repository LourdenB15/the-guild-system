import * as questRepository from "../repositories/quest.repositories.js";
import { badRequest } from "../utils/error.js";

export async function getAvailableQuests(user_id) {
  const normalizedUuid = user_id.trim();
  const isValidUuid =
    /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
      normalizedUuid,
    );
  if (!isValidUuid) {
    throw badRequest("Invalid Credentials");
  }
  const quests = await questRepository.getAvailableQuests();
  return quests;
}
