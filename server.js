import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/sentiment", async (req, res) => {
  try {
    const { review } = req.body;

    if (!review) {
      return res.status(400).json({
        error: "Review tidak boleh kosong"
      });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const prompt = `Sentimen: "${review}". Jawab: Positif, Negatif, atau Netral.`;

    const result = await model.generateContent(prompt);
    const sentiment = result.response.text().trim();

    res.json({
      review: review,
      sentiment: sentiment
    });

  } catch (error) {
    res.status(500).json({
      error: "Gagal memproses sentimen"
    });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server berjalan di http://localhost:${process.env.PORT}`);
});
