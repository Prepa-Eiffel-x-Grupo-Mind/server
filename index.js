const express = require("express");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/feedback", (req, res) => {
  res.status(200).send("ok");
});

require("./bootstrap.js")(app);
