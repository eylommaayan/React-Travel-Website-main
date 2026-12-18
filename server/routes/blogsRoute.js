import { Router } from "express";
import mongoose from "mongoose";
import Blog from "../models/blogModel.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = Router();

// Loads the post for every /:id route
router.param("id", async (req, res, next, id) => {
  const blog = mongoose.isValidObjectId(id) ? await Blog.findById(id) : null;
  if (!blog) return res.status(404).json({ message: "הפוסט לא נמצא" });
  req.blog = blog;
  next();
});

// Personal blog: everyone reads, only the admin writes
const adminOnly = [requireAuth, requireAdmin];

const readFields = ({ title, description, image } = {}) => ({
  title,
  description,
  image,
});

// GET /api/blogs – newest first
router.get("/", async (_req, res) => {
  res.json(await Blog.find().sort({ createdAt: -1 }));
});

router.get("/:id", (req, res) => {
  res.json(req.blog);
});

router.post("/", adminOnly, async (req, res) => {
  const blog = await Blog.create({
    ...readFields(req.body),
    author: req.user._id,
    authorName: req.user.username,
  });
  res.status(201).json({ message: "הפוסט נשמר בהצלחה", blog });
});

router.put("/:id", adminOnly, async (req, res) => {
  req.blog.set(readFields(req.body));
  res.json(await req.blog.save());
});

router.delete("/:id", adminOnly, async (req, res) => {
  await req.blog.deleteOne();
  res.json({ message: "הפוסט נמחק" });
});

// Delete all posts
router.delete("/", adminOnly, async (_req, res) => {
  const { deletedCount } = await Blog.deleteMany({});
  res.json({ message: "כל הפוסטים נמחקו", deletedCount });
});

export default router;
