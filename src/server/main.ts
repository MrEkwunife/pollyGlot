import "dotenv/config";
import express from "express";
import ViteExpress from "vite-express";
import OpenAI from "openai";
import { ChatCompletionMessageParam } from "openai/resources/chat";

import { checkEnvironment } from "./utils";

const app = express();
app.use(express.json());
checkEnvironment();
const openai = new OpenAI({
  baseURL: process.env.AI_URL,
  apiKey: process.env.AI_KEY,
});

const messages: ChatCompletionMessageParam[] = [
  {
    role: "system",
    content: `You are a professional language translator. Translate between English and the following languages:
- French
- Spanish
- Japanese

Instructions:
- If the input is in English, translate it to the specified target language.
- If the input is in one of the target languages, translate it to English.
- Provide only the translation. No explanations, introductions, or conclusions.
- Preserve the tone and style of the original text.
    `,
  },
];

app.get("/hello", (_, res) => {
  res.send("Hello Vite + TypeScript!");
});

app.post("/api/translate", async (req, res) => {
  const { text, language } = req.body;

  try {
    messages.push({
      role: "user",
      content: `Translate this to ${language}: ${text}`,
    });

    const response = await openai.chat.completions.create({
      model: process.env.AI_MODEL!,
      messages: messages,
    });
    const translation = response.choices[0].message.content;
    messages.push({
      role: "assistant",
      content: translation || "Failed to Translate",
    });

    res.json({ translation });
  } catch (error) {
    res.status(500).json({ error: "Translation failed" });
  }
});

ViteExpress.listen(app, 3000, () =>
  console.log("Server is listening on port 3000..."),
);
