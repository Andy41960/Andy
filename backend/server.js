
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "FOOTBALL EXPERT PRO",
    status: "online",
    version: "1.0.0"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/matches", async (req, res) => {
  const apiKey = process.env.APISPORTS_KEY;

  if (!apiKey) {
    return res.status(503).json({
      error: "API-Sports non configurée"
    });
  }

  try {
    const response = await fetch(
      "https://v3.football.api-sports.io/fixtures?date=" +
      (req.query.date || new Date().toISOString().slice(0, 10)),
      {
        headers: { "x-apisports-key": apiKey }
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Erreur API football" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("FOOTBALL EXPERT PRO lancé sur le port " + PORT);
});
