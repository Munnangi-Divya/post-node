const express = require("express");
const app = express();

app.use(express.json());

app.post("/api/transform", (req, res) => {
  const text = req.body.sentence || "";

  const words = text
    .trim()
    .split(/\s+/)
    .map(w => w.toLowerCase());

  const unique = [...new Set(words)];

  const reversedSentence = text
    .split(/\s+/)
    .reverse()
    .join(" ");

  res.json({
    word_count: words.length,
    unique_words: unique,
    reversed_sentence: reversedSentence
  });
});

app.listen(3000, () => {
  console.log("Server running on 3000");
});
