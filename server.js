const express = require("express");
const Anthropic = require("@anthropic-ai/sdk");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const client = new Anthropic();

app.post("/api/chat", async (req, res) => {
  const { system, messages, max_tokens = 1000 } = req.body;

  try {
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens,
      system,
      messages,
    });

    res.json({ text: response.content[0]?.text || "" });
  } catch (err) {
    console.error("API error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Crucible running at http://localhost:${PORT}`);
});
