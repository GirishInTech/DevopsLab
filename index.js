const express = require("express");
const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Doing program 4, Git + Docker Integration");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
