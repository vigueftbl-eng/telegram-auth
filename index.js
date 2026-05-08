import express from "express";

const app = express();
app.use(express.json());

const keys = new Set(["key123"]);

app.post("/verify", (req, res) => {
    const { key } = req.body;

    if (keys.has(key)) {
        return res.json({ valid: true });
    }

    return res.json({ valid: false });
});

app.listen(3000, () => console.log("Server running"));