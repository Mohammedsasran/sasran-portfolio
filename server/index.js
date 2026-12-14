import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const Portfolio = mongoose.model("Portfolio", new mongoose.Schema({}, { strict: false }));
const Message = mongoose.model("Message", new mongoose.Schema({ name: String, email: String, text: String }, { timestamps: true }));

const app = express();
app.use(cors(), express.json());  

app.get("/api/portfolio", async (_req, res) => {
  const doc = await Portfolio.findOne().lean();
  doc ? res.json(doc) : res.status(404).json({ error: "Run: npm run seed" });
});
app.post("/api/contact", async (req, res) => {
  const { name, email, text } = req.body || {};
  if (!name || !email || !text) return res.status(400).json({ error: "All fields required" });
  await Message.create({ name, email, text });
  res.json({ ok: true });
});

await mongoose.connect(process.env.MONGO_URI);
app.listen(process.env.PORT || 5000, () => console.log("API on :" + (process.env.PORT || 5000)));
