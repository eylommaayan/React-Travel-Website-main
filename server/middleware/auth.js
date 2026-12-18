import User from "../models/userModel.js";
import { verifyToken } from "../utils/auth.js";

async function getUserFromRequest(req) {
  const token = req.cookies?.token;
  if (!token) return null;

  try {
    const payload = verifyToken(token);
    return await User.findById(payload.sub).select("_id username role");
  } catch {
    return null;
  }
}

export async function optionalAuth(req, _res, next) {
  req.user = await getUserFromRequest(req);
  next();
}

export async function requireAuth(req, res, next) {
  req.user = await getUserFromRequest(req);
  if (!req.user) {
    return res.status(401).json({ message: "יש להתחבר כדי לבצע פעולה זו" });
  }
  next();
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "פעולה זו מותרת לאדמין בלבד" });
  }
  next();
}
