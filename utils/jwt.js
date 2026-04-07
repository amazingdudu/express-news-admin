import jwt from "jsonwebtoken";
import redis from "../config/redis.js";
import { v4 as uuidv4 } from "uuid";

const SECRET = process.env.JWT_SECRET;
const EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

export const generateToken = (payload) => {
  return jwt.sign(payload, SECRET, {
    expiresIn: EXPIRES_IN,
  });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, SECRET);
  } catch (err) {
    throw new Error("Invalid token");
  }
};

export const generateAccessToken = (payload) => {
  return jwt.sign(payload, SECRET, {
    expiresIn: "15m",
  });
};

export const generateRefreshToken = async (payload) => {
  const jti = uuidv4();

  const token = jwt.sign(
    {
      userId: payload.id,
      jti,
    },
    SECRET,
    {
      expiresIn: "30d",
    },
  );

  try {
    await redis.set(`refresh_token:${jti}`, payload.id, "EX", 7 * 24 * 60 * 60); // Store in Redis with 7 days expiration
  } catch (error) {
    console.error("Failed to store refresh token in Redis:", error);
  }

  return token;
};

export const verifyRefreshToken = async (token) => {
  try {
    const payload = jwt.verify(token, SECRET);

    const exists = await redis.get(`refresh_token:${payload.jti}`);
    if (!exists) {
      throw new Error("Refresh token not found");
    }

    return payload;
  } catch (err) {
    throw new Error("Invalid refresh token");
  }
};

export const revokeRefreshToken = async (jti) => {
  await redis.del(`refresh_token:${jti}`);
};
