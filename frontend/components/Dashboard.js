import { useEffect, useState } from "react";
import { fetchTasks, createTask, deleteTask } from "../services/api";

export default function TaskList({ token }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const loadTasks = async () => setTasks(await fetchTasks(token));

  const addTask = async () => {
    await createTask(title, token);
    setTitle("");
    loadTasks();
  };

  const removeTask = async (id) => {
    await deleteTask(id, token);
    loadTasks();
  };

  useEffect(() => { loadTasks(); }, []);

  return (
    <div>
      <h3>Tasks</h3>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title"/>
      <button onClick={addTask}>Add Task</button>
      <ul>
        {tasks.map(t => (
          <li key={t.id}>{t.title} <button onClick={() => removeTask(t.id)}>Delete</button></li>
        ))}
      </ul>
    </div>
  );
}