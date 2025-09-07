const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const depenseRoutes = require("./routes/depense.routes");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api/depenses", depenseRoutes);

module.exports = app;
