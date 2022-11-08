const express = require("express");
const FeedbackValidator = require("./feedback/feedback-validator.js");
const FeedbackModel = require("./feedback/feedback-model.js");
const { validate } = require("./common/validate.js");
const preprocessErrors = require("./common/preprocess-errors.js");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/feedback", async (req, res) => {
  console.log(req.body);
  const error = validate(req.body, FeedbackValidator);
  if (error) {
    return res.status(400).json({
      message: "check if the fields are correct",
      errors: preprocessErrors(error.failures()),
    });
  }
  const feedback = await FeedbackModel.create({
    fullName: req.body.name,
    email: req.body.email,
    message: req.body.message,
  });
  res.status(200).json({
    message: "feedback created successfully",
    feedback,
  });
});

require("./bootstrap.js")(app);
