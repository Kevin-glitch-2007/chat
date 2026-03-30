const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const BASE_URL = "https://cataas.com/api";

// GET CATS
app.get("/cats", async (req, res) => {
  try {
    const { tags = "", skip = 0, limit = 10 } = req.query;

    const response = await axios.get(`${BASE_URL}/cats`, {
      params: { tags, skip, limit },
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Erreur API" });
  }
});

// IMAGE
app.get("/cat/:id", (req, res) => {
  res.redirect(`https://cataas.com/cat/${req.params.id}`);
});

app.listen(3001, () => {
  console.log("http://localhost:3001");
});