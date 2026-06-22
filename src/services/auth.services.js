import * as authRepository from "../repositories/auth.repositories.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";
function badRequest(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

export async function register(name, email, password) {
  if (!name || !email || !password) {
    throw badRequest("All fields are required!");
  }
  const normalizedEmail = email.trim().toLowerCase();
  const emailCheck = /^[^@]+@[^@]+\.[^@]+$/.test(normalizedEmail);
  const hasWhiteSpace = /\s/.test(normalizedEmail);
  if (!emailCheck || hasWhiteSpace) {
    throw badRequest("Invalid Email!");
  }
  const existingUser = await authRepository.findUserByEmail(normalizedEmail);
  if (existingUser) {
    throw badRequest("Email already in use!");
  }

  const trimmedName = name.trim();
  if (trimmedName.length <= 2) {
    throw badRequest("Name must be more than 2 characters!");
  }
  if (password.length < 8) {
    throw badRequest("Password must be atleast 8 characters!");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await authRepository.createUser(
    trimmedName,
    normalizedEmail,
    hashedPassword,
  );
  return user;
}

export async function login(email, password) {
  if (!email || !password) {
    throw badRequest("All fields are required!");
  }
  const normalizedEmail = email.trim().toLowerCase();
  const emailCheck = /^[^@]+@[^@]+\.[^@]+$/.test(normalizedEmail);
  const hasWhiteSpace = /\s/.test(normalizedEmail);
  if (!emailCheck || hasWhiteSpace) {
    throw badRequest("Invalid email!");
  }
  const existingUser = await authRepository.findUserByEmail(normalizedEmail);
  if (!existingUser) {
    throw badRequest("Invalid credentials!");
  }
  const isMatch = await bcrypt.compare(password, existingUser.password);
  if (!isMatch) {
    throw badRequest("Invalid credentials!");
  }
  const token = jwt.sign({ id: existingUser.id, email }, ENV.JWT_SECRET, {
    expiresIn: "1m",
  });
  return {token};
}

export async function getProfile(id){
  const normalizedUuid = id.trim();
  const validUuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(normalizedUuid);
  if(!validUuid) {
    throw badRequest('Invalid credentials!');
  }
  const user = await authRepository.findUserById(normalizedUuid);
  return user;
}