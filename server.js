const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Store messages temporarily
let messages = [];

// Home route
app.get("/", (req, res) => {
    res.send("Guestbook Backend is Running");
});

// Get all messages
app.get("/messages", (req, res) => {
    res.json(messages);
});

// Add a new message
app.post("/messages", (req, res) => {
    const { name, message } = req.body;

    messages.push({
        name,
        message
    });

    res.json({
        success: true,
        message: "Guest message added successfully!"
    });
});

app.listen(4000, () => {
    console.log("Server running on http://localhost:4000");
});