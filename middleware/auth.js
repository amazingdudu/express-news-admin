import jwt from "jsonwebtoken";
import db from "../config/db.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "未登录" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 验证用户是否存在
    const [users] = await db.query(
      "SELECT id, username, role FROM users WHERE id = ?",
      [decoded.id],
    );

    if (users.length === 0) {
      res.status(401).json({ message: "用户不存在" });
      return;
    }

    // 将用户信息添加到上下文中
    req.user = users[0];

    next();
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};
