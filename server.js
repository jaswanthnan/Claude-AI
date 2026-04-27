import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

app.post("/api/claude/chat", async (req, res) => {
    try {
        const { message } = req.body;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: message,
        });

        res.json({
            reply: response.text,
        });
    } catch (err) {
        console.error("Gemini error:", err);
        res.status(500).json({
            error: "Failed to get Gemini response",
        });
    }
});

app.listen(process.env.PORT || 5000, () => {
    console.log("Gemini server running on http://localhost:5000");
});