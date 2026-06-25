import * as questServices from "../services/quest.services.js";

export async function getAvailableQuests(req, res) {
  const { id } = req.user ?? {};
  if (!id) {
    return res.status(400).json({ error: "Invalids Credentials" });
  }
  try {
    const quests = await questServices.getAvailableQuests(id);
    return res.status(200).json({
      message: "Fetched all available quests successfully!",
      quests,
    });
  } catch (error) {
    const status = error.status;
    console.log("status code:", status);
    console.error("error:", error);
    return res.status(status).json({
      error: status === 500 ? "Internal server error" : error.message,
    });
  }
}
