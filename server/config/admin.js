import bcrypt from "bcryptjs";
import User from "../models/userModel.js";

export async function ensureAdmin() {
  const username = process.env.ADMIN_USERNAME?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error("ADMIN_USERNAME and ADMIN_PASSWORD are required");
  }

  const admin = await User.findOne({ username }).select("+passwordHash");

  if (!admin) {
    await User.create({
      username,
      passwordHash: await bcrypt.hash(password, 12),
      role: "admin",
    });
    return;
  }

  // Runs on every serverless cold start, so only write when something changed
  const samePassword = await bcrypt.compare(password, admin.passwordHash);
  if (samePassword && admin.role === "admin") return;

  if (!samePassword) admin.passwordHash = await bcrypt.hash(password, 12);
  admin.role = "admin";
  await admin.save();
}
