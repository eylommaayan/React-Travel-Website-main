import { Router } from "express";
import bcrypt from "bcryptjs";
import User from "../models/userModel.js";
import { createToken } from "../utils/auth.js";
import { optionalAuth } from "../middleware/auth.js";

// No registration: the only account is the admin from the environment variables
const router = Router();

const cookieOptions = () => ({
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
});

const publicUser = (user) => ({
  id: user._id,
  username: user.username,
  role: user.role,
});

// Validates the body and puts the normalized values on req.credentials
function readCredentials(req, res, next) {
  const { username, password } = req.body ?? {};
  const name = typeof username === "string" ? username.trim().toLowerCase() : "";

  if (name.length < 3 || name.length > 30) {
    return res
      .status(400)
      .json({ message: "שם משתמש חייב להכיל בין 3 ל־30 תווים" });
  }
  if (typeof password !== "string" || password.length < 6) {
    return res.status(400).json({ message: "סיסמה חייבת להכיל לפחות 6 תווים" });
  }
  req.credentials = { username: name, password };
  next();
}

router.post("/login", readCredentials, async (req, res) => {
  const { username, password } = req.credentials;
  const user = await User.findOne({ username }).select("+passwordHash");
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ message: "שם משתמש או סיסמה שגויים" });
  }
  res.cookie("token", createToken(user), {
    ...cookieOptions(),
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.json({ user: publicUser(user) });
});

// { user: null } for visitors, so the site can ask without causing an error
router.get("/me", optionalAuth, (req, res) => {
  res.json({ user: req.user ? publicUser(req.user) : null });
});

router.post("/logout", (_req, res) => {
  res.clearCookie("token", cookieOptions());
  res.status(204).end();
});

export default router;
