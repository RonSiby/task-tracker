import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = () => {
    fetch("http://localhost:8080/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = () => {
    if (!title) return;

    fetch("http://localhost:8080/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    }).then(() => {
      setTitle("");
      fetchTasks();
    });
  };

  const updateStatus = (id, status) => {
    fetch(`http://localhost:8080/api/tasks/${id}/status?status=${status}`, {
      method: "PUT"
    }).then(() => fetchTasks());
  };

  const deleteTask = (id) => {
    fetch(`http://localhost:8080/api/tasks/${id}`, {
      method: "DELETE"
    }).then(() => fetchTasks());
  };

  return (
    <div className="container">
      <h2>Task Tracker</h2>

      <div className="input-group">
        <input
          placeholder="Enter task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <button onClick={createTask}>Add</button>
      </div>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <span
              className={
                task.status === "TODO"
                  ? "todo"
                  : task.status === "IN_PROGRESS"
                  ? "inprogress"
                  : "done"
              }
            >
              {task.title} - {task.status}
            </span>

            {task.status === "TODO" && (
              <button onClick={() => updateStatus(task.id, "IN_PROGRESS")}>
                Start
              </button>
            )}

            {task.status === "IN_PROGRESS" && (
              <button onClick={() => updateStatus(task.id, "DONE")}>
                Done
              </button>
            )}

            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
