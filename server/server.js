// Local API server. On Vercel, api/index.js is used instead.
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import app from "./app.js";
import { dbConnect } from "./config/dbConnect.js";

dotenv.config({
  path: fileURLToPath(new URL(".env", import.meta.url)),
  quiet: true,
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ API running on http://localhost:${PORT}`);
});

dbConnect().then(
  () => console.log("✅ MongoDB connected"),
  (err) => console.error("❌ Mongo connection error:", err.message),
);
