import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import { User } from "./User.js";

export const Task = sequelize.define("Task", {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    title: DataTypes.STRING,
    status: { type: DataTypes.STRING, defaultValue: "TODO" }
});

User.hasMany(Task);
Task.belongsTo(User);
