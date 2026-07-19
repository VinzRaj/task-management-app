import React, { useEffect, useState } from "react";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5001";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [message, setMessage] = useState("Loading tasks...");

  async function loadTasks() {
    try {
      const response = await fetch(`${apiUrl}/api/tasks`);

      if (!response.ok) {
        throw new Error("Unable to load tasks.");
      }

      const data = await response.json();
      setTasks(data);
      setMessage(data.length ? "" : "No tasks yet.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function addTask(event) {
    event.preventDefault();

    const name = taskName.trim();
    if (!name) return;

    try {
      const response = await fetch(`${apiUrl}/api/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
      });

      if (!response.ok) {
        throw new Error("Unable to add task.");
      }

      const createdTask = await response.json();
      setTasks((currentTasks) => [createdTask, ...currentTasks]);
      setTaskName("");
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteTask(taskId) {
    try {
      const response = await fetch(`${apiUrl}/api/tasks/${taskId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete task.");
      }

      setTasks((currentTasks) =>
        currentTasks.filter((task) => task._id !== taskId)
      );
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">AWS Deployment Learning Project</p>
        <h1>Task Manager</h1>
        <p className="intro">
          Add a task, store it in MongoDB, and retrieve it through the Node.js
          API.
        </p>

        <form onSubmit={addTask} className="task-form">
          <input
            value={taskName}
            onChange={(event) => setTaskName(event.target.value)}
            placeholder="Enter a task"
            aria-label="Task name"
          />
          <button type="submit">Add Task</button>
        </form>

        {message && <p className="message">{message}</p>}

        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task._id}>
              <span>{task.name}</span>
              <button
                className="delete-button"
                type="button"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
