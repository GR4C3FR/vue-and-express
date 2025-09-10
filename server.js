const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
const items = [
    {invention: "Camera", year: 1816},
    {invention: "Light bulb", year: 1879},
    {invention: "Rubik's Cube", year: 1974}
];

app.get("/api/items", (req, res) => {
    res.json(items);
});

// RUN server.js FIRST THEN npm run dev while in vue folder
const server = app.listen(8080, () => {
    const host = server.address().address;
    const port = server.address().port;
    console.log(`Server running at http://${host}:${port}`);
})