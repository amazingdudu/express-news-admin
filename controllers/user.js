import * as userService from "../services/user.js";

export const register = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      throw new Error("Username and password are required");
    }

    const data = await userService.register({ username, password });
    res.json({ success: true, data });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    if (!req.body || !req.body.username || !req.body.password) {
      res.status(400);
      throw new Error("Username and password are required");
    }

    const result = await userService.login(req.body);

    const { refreshToken } = result;
    delete result.refreshToken;

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
    });
    res.json({ success: true, data: result });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
