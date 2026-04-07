import * as userModel from "../models/user.js";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt.js";
import bcrypt from "bcryptjs";

export const register = async ({ username, password }) => {
  const existingUser = await userModel.findOne(username);

  if (existingUser) {
    throw new Error("用户名已存在");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(String(password), salt);
  const user = await userModel.create({ username, password: hashedPassword });

  const userInfo = {
    id: user.insertId,
    username,
  };
  const accessToken = generateAccessToken(userInfo);
  const refreshToken = await generateRefreshToken(userInfo);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
  });

  return {
    ...userInfo,
    role: user.role,
    accessToken,
  };
};

export const login = async ({ username, password }) => {
  const user = await userModel.findByUsername(username);

  if (!user) throw new Error("用户不存在");

  const isValidPassword = await bcrypt.compare(password, user.password);

  if (!isValidPassword) {
    throw new Error("密码错误");
  }

  const userInfo = {
    id: user.id,
    username: user.username,
  };

  const accessToken = generateAccessToken(userInfo);

  const refreshToken = await generateRefreshToken(userInfo);

  return {
    accessToken,
    ...userInfo,
    role: user.role,
    refreshToken,
  };
};
