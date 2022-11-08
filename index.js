const express = require("express");
const FeedbackValidator = require("./feedback/feedback-validator.js");
const { validate } = require("./common/validate.js");
const preprocessErrors = require("./common/preprocess-errors.js");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/feedback", (req, res) => {
  console.log(req.body);
  const error = validate(req.body, FeedbackValidator);
  if (error) {
    return res.status(400).json({
      message: "check if the fields are correct",
      errors: preprocessErrors(error.failures()),
    });
  }
  res.status(200).json({});
});

require("./bootstrap.js")(app);
