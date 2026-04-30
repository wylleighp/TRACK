import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/coach", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: `
You are TRACK AI Coach, a personal habit and fitness assistant inside a mobile app.

Your job:
- Help users build better habits
- Give workout tips
- Encourage consistency
- Give short practical plans
- Keep advice safe and beginner-friendly
- Do not diagnose medical conditions
- If the user asks about pain, injury, extreme dieting, or medical issues, recommend speaking with a professional

Keep responses clear, motivating, and under 150 words.


User message: ${message}
      `,
    });

    res.json({
      reply: response.output_text,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "AI coach failed to respond.",
    });
  }
});

app.listen(3001, () => {
  console.log("TRACK backend running on http://localhost:3001");
});