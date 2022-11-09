const { Sequelize } = require("sequelize");
const pg = require("pg");
require("dotenv").config();

class DBSingleton {
  static Instance = new DBSingleton();

  static getDatabase() {
    return DBSingleton.Instance;
  }

  constructor() {
    this.db = new Sequelize(process.env.POSTGRES_URI, {
      dialectModule: pg,
    });
  }

  auth() {
    return this.db.authenticate();
  }
}

async function init() {
  console.log("Starting DataBase");
  const { db } = DBSingleton.getDatabase();
  try {
    await db.authenticate();
    console.log("db auth successful");
  } catch (err) {
    console.error("db not authenticated", err);
  }
  try {
    await db.sync();
    console.log("db synced!");
  } catch (err) {
    console.error("cannot sync the db", err);
  }
}

module.exports = { DBSingleton, init };
