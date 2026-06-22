import * as authServices from "../services/auth.services.js";
import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";

export async function register(req, res) {
  const { name, email, password } = req.body ?? {};
  try {
    const user = await authServices.register(name, email, password);
    return res
      .status(201)
      .json({ message: "User created successfully!", user });
  } catch (error) {
    const status = error.status || 500;
    console.error("Error:", error.message);
    return res.status(status).json({
      error: status === 500 ? "Internal server error" : error.message,
    });
  }
}

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  try {
    const token = await authServices.login(email, password);
    return res.status(200).json({ message: "Login successfully!", ...token });
  } catch (error) {
    const status = error.status || 500;
    console.error("Error: ", error.message);
    return res.status(status).json({
      error: status === 500 ? "Internal server error" : error.message,
    });
  }
}

export async function getProfile(req, res) {
  const id = req.user.id;
  try {
    const user = await authServices.getProfile(id);
    return res
      .status(200)
      .json({ message: "Profile fetched successfully!", user });
  } catch (error) {
    const status = error.status || 500;
    console.error("Error:", error.message);
    return res
      .status(400)
      .json({
        error: status === 500 ? "Internal server error" : error.message,
      });
  }
}
