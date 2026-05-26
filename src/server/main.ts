import "dotenv/config";
import express from "express";
import ViteExpress from "vite-express";
import OpenAI from "openai";

import { checkEnvironment } from "./utils";

const app = express();
checkEnvironment();

app.get("/hello", (_, res) => {
  res.send("Hello Vite + TypeScript!");
});

app.post("/api/text", async (req, res) => {
  const { text } = req.body;
});

ViteExpress.listen(app, 3000, () =>
  console.log("Server is listening on port 3000..."),
);
