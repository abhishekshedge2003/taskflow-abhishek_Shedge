const express = require("express");
const app = express();
const PORT = 3000;
const fs = require("fs");
// Middleware to read JSON
app.use(express.json());
app.use(express.static("public"));

// Test route
app.get("/", (req, res) => {
    res.send("Greening India Backend is Running 🌱");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
let trees = [];

if (fs.existsSync("data.json")) {
    const data = fs.readFileSync("data.json");
    trees = JSON.parse(data);
}

app.post("/add-tree", (req, res) => {
    const { treeName, location, count } = req.body;

    trees.push({ treeName, location, count });

    fs.writeFileSync("data.json", JSON.stringify(trees, null, 2));

    res.json({ message: "Tree data added successfully 🌳" });
});
app.get("/trees", (req, res) => {
    res.json(trees);
});

app.delete("/delete-tree/:index", (req, res) => {
    const index = req.params.index;

    trees.splice(index, 1);

    fs.writeFileSync("data.json", JSON.stringify(trees, null, 2));

    res.json({ message: "Tree deleted successfully ❌" });
});