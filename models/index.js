// models/index.js
import { Sequelize } from "sequelize";
import UserModel from "./user.js";

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "database.sqlite",
});

const User = UserModel(sequelize);

// Synchroniser la base
await sequelize.sync();

export { sequelize, User };
