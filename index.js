const express = require("express");
const path = require("path");
const FeedbackValidator = require("./feedback/feedback-validator.js");
const FeedbackModel = require("./feedback/feedback-model.js");
const { validate } = require("./common/validate.js");
const preprocessErrors = require("./common/preprocess-errors.js");

const allowCors = (fn) => async (req, res) => {
  res.setHeader("Access-Control-Allow-Credentials", true);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET,POST"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }
  return await fn(req, res);
};

const app = express();
app.use(allowCors());
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));
app.use("/static", express.static(path.join(__dirname, "public")));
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

app.get("/feedback", async (req, res) => {
  const { p, l } = req.query;
  console.log({ p, l });
  const page = Number(p || 1);
  let limit = Number(l);
  if (Number.isNaN(limit)) {
    limit = 20;
  }
  let offset = 0;
  if (page > 0) {
    offset = (page - 1) * limit;
  }
  console.log({
    limit,
    offset,
  });

  const feedbackList = (
    await FeedbackModel.findAndCountAll({
      limit,
      offset,
    })
  ).rows.map((feedback) => ({
    name: feedback.fullName,
    email: feedback.email,
    message: feedback.message,
    createdAt: new Date(feedback.createdAt).toISOString().split("T")[0],
  }));
  let next = page + 1;
  let prev = page - 1;
  prev = prev < 1 ? 1 : prev;
  res.render("feedback/list", {
    list: feedbackList,
    pagination: {
      next,
      prev,
      page,
    },
  });
});

require("./bootstrap.js")(app);
