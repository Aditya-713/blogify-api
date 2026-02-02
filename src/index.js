const express = require("express");

const app = express();
const PORT = 3000;

const portRouter = require('./routes/posts.routes.js');


// test route
app.get("/", (req, res) => {
    res.send("Welcome to the Blogify API!");
});

app.use('/api/v1/posts', portRouter);

// START SERVER (THIS WAS MISSING)
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
