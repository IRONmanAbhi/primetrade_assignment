import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    const fetchTasks = async () => {
        const res = await api.get("/tasks");
        setTasks(res.data);
    };

    const addTask = async () => {
        await api.post("/tasks", { title });
        setTitle("");
        fetchTasks();
    };

    const deleteTask = async (id) => {
        await api.delete(`/tasks/${id}`);
        fetchTasks();
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <div>
            <h2>Tasks</h2>

            <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="New task"
            />
            <button onClick={addTask}>Add</button>

            <ul>
                {tasks.map(t => (
                    <li key={t.id}>
                        {t.title}
                        <button onClick={() => deleteTask(t.id)}>X</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
