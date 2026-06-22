import express from "express";
import { ENV } from "./config/env.js";
import { pool } from "./config/db.js";
import authRoutes from "../src/routes/auth.route.js";

const app = express();

app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  return res.status(200).json({ message: "ok" });
});

try {
  const result = await pool.query("SELECT NOW()");
  console.log("Database connected:", result.rows[0].now);
  app.listen(ENV.PORT, (req, res) => {
    console.log("Server is running on port:", ENV.PORT);
  });
} catch (error) {
  console.log("Database connection failed!", error);
  process.exit(1);
}
