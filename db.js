const { Sequelize } = require("sequelize");

export class DBSingleton {
  static Instance = new DBSingleton();

  static getDatabase() {
    return DBSingleton.Instance.db;
  }

  constructor() {
    this.db = new Sequelize({
      dialect: "sqlite",
      storage: "./db.sqlite",
    });
  }
}
