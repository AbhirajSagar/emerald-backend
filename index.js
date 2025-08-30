import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/postback", (req, res) =>
{
    const data = req.query;
    res.json({ status: "success", data  });
});

app.listen(PORT, () =>
{
    console.log(`Postback server running on http://localhost:${PORT}`);
});
