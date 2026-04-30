const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// serve static files
app.use(express.static(path.join(__dirname, "public")));

// redirect root to index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// fallback (za sve ostalo)
app.get("*", (req, res) => {
    res.redirect("/");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});