const { size, string } = require("superstruct");

const NameValidator = size(string(), 2, 256);
const MessageValidator = size(string(), 3, 256);

module.exports = {
  NameValidator,
  MessageValidator,
};
