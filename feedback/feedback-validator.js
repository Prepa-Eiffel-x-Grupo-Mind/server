const { object } = require("superstruct");
const {
  NameValidator,
  MessageValidator,
} = require("../common/text-validators.js");
const { EmailValidator } = require("../common/email-validator.js");

const FeedbackValidator = object({
  name: NameValidator,
  email: EmailValidator,
  message: MessageValidator,
});

module.exports = FeedbackValidator;
