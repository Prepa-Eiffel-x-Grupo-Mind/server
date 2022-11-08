const { assert } = require("superstruct");

const validate = (data, validator) => {
  try {
    assert(data, validator);
  } catch (e) {
    return e;
  }
  return null;
};

module.exports = {
  validate,
};
