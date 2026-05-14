import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("✅ Esona OpenRouter Proxy is running!");
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages) return res.status(400).json({ error: "No messages provided" });

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) return res.status(500).json({ error: "Missing OpenRouter API Key" });

    // Convert messages into the OpenRouter chat format
    const formattedMessages = messages.map(m => ({
      role: m.role || "user",
      content: m.content
    }));

    // ✅ Choose your model — e.g., "gpt-4o", "claude-3-opus", "mistral-large"
    const model = "gpt-4o";

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000", // optional but recommended
        "X-Title": "Esona AI"
      },
      body: JSON.stringify({
        model,
        messages: formattedMessages,
      }),
    });

    const data = await response.json();
    console.log("🔍 OpenRouter API Response:", data);

    if (data.error) {
      console.error("❌ OpenRouter API Error:", data.error);
      return res.status(500).json({ error: data.error });
    }

    const botReply =
      data?.choices?.[0]?.message?.content || "Sorry, I couldn't process that.";
    res.json({ choices: [{ message: { content: botReply } }] });
  } catch (err) {
    console.error("🚨 OpenRouter API Error:", err);
    res.status(500).json({ error: "Failed to connect to OpenRouter" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
