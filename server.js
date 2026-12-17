const express = require("express");

const app = express();
const PORT = 3000;

// Route principale : confirme que le serveur est bien lance.
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "Le serveur est lance avec succes.",
  });
});

app.listen(PORT, () => {
  console.log(`Serveur demarre sur http://localhost:${PORT}`);
});
