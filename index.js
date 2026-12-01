const express = require("express");
const path = require("path");

const app = express();

// Os arquivos da BIT STORE (index.html e style.css) ficam na raiz do projeto.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`BIT STORE online na porta ${PORT}`);
});
