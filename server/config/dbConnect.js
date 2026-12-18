import mongoose from "mongoose";
import User from "../models/userModel.js";
import { ensureAdmin } from "./admin.js";

let ready = null;

async function connect() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is undefined – check your .env file!");
  }
  await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 8000,
  });
  await User.init(); // make sure the unique username index exists
  await ensureAdmin();
}

// One shared connection per process. On failure the promise is cleared so the
// next request tries again (a serverless function must not call process.exit).
export function dbConnect() {
  ready ??= connect().catch((err) => {
    ready = null;
    throw err;
  });
  return ready;
}
