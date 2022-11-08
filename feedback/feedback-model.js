const { DataTypes } = require("sequelize");
const { DBSingleton } = require("../db");

export const FeedbackModel = DBSingleton.getDatabase().define("Feedback", {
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
});
