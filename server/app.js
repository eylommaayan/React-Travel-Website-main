// The Express app itself. Used by server.js (local) and api/index.js (Vercel).
import express from "express";
import cookieParser from "cookie-parser";
import { dbConnect } from "./config/dbConnect.js";
import blogsRouter from "./routes/blogsRoute.js";
import authRouter from "./routes/authRoute.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api", async (_req, res, next) => {
  try {
    await dbConnect();
  } catch (err) {
    console.error("❌ Database is not ready:", err.message);
    return res
      .status(503)
      .json({ message: "הבלוג לא זמין כרגע, נסו שוב בעוד כמה רגעים" });
  }
  next();
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/blogs", blogsRouter);
app.use("/api/auth", authRouter);
app.use("/api", (_req, res) => res.status(404).json({ message: "לא נמצא" }));

// Express 5 forwards rejected async handlers here
app.use((err, _req, res, _next) => {
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: "חובה למלא כותרת ותוכן" });
  }
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: "בקשה לא תקינה" });
  }
  console.error(err);
  res.status(500).json({ message: "שגיאת שרת, נסו שוב" });
});

export default app;
