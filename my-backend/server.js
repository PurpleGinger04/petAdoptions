const express = require("express");
require("./db");

const app = express();
app.use(express.json());

// ROUTES
app.use("/pets", require("./routes/petRoutes"));
app.use("/users", require("./routes/userRoutes"));
app.use("/adoptions", require("./routes/adoptionRoutes"));

// TEST
app.get("/", (req, res) => {
    res.send("Pet Shelter API 🐶");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
app.use(express.static("public"));
