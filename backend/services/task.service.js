import { Task } from "../models/Task.js";

export const TaskService = {
    create(title, userId) {
        return Task.create({ title, UserId: userId });
    },
    list(userId) {
        return Task.findAll({ where: { UserId: userId } });
    },
    delete(id, userId) {
        return Task.destroy({ where: { id, UserId: userId } });
    }
};
