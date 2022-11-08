const { pattern, size, string } = require("superstruct");

const emailRegex = /[\d\w]+@[\d\w]+\.[\d\w]+/;

const EmailValidator = size(pattern(string(), emailRegex), 5, 256);

module.exports = { EmailValidator };
