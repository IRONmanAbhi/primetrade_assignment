import { TaskService } from "../services/task.service.js";
import { redis } from "../config/redis.js";
import { taskSchema } from "../utils/validators.js";

export const getTasks = async (req, res) => {
    const cache = await redis.get(`tasks:${req.user.id}`);
    if (cache) return res.json(JSON.parse(cache));

    const tasks = await TaskService.list(req.user.id);
    await redis.setEx(`tasks:${req.user.id}`, 60, JSON.stringify(tasks));
    res.json(tasks);
};

export const createTask = async (req, res) => {
    taskSchema.parse(req.body);
    await TaskService.create(req.body.title, req.user.id);
    await redis.del(`tasks:${req.user.id}`);
    res.status(201).json({ message: "Task created" });
};

export const deleteTask = async (req, res) => {
    await TaskService.delete(req.params.id, req.user.id);
    await redis.del(`tasks:${req.user.id}`);
    res.json({ message: "Task deleted" });
};
