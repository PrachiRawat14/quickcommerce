const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());

app.get("/api/data", (req, res) => {
    const raw = fs.readFileSync("data.json");
    const json = JSON.parse(raw);
    res.json(json);
});

app.listen(5000, () => console.log("Server running on port 5000"));
