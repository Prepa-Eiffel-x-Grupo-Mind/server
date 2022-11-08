const { DataTypes } = require("sequelize");
const { DBSingleton } = require("../db");

const FeedbackModel = DBSingleton.getDatabase().db.define(
  "Feedback",
  {
    fullName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    updatedAt: false,
    createdAt: true,
  }
);

module.exports = FeedbackModel;
