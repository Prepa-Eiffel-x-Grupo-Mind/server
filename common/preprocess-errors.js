const preproccessErrors = (errors) => {
  return errors.map((error) => ({
    message: error.message,
    field: error.key,
    path: error.path,
  }));
};

module.exports = preproccessErrors;
