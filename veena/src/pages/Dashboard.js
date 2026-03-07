import { useState, useEffect } from "react";
import "./Dashboard.css";

function Dashboard() {

  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
});

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
  // Add task
  const addTask = () => {
    if (taskInput.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: taskInput,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Mark complete
  const toggleComplete = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };
const totalTasks = tasks.length;
const completedTasks = tasks.filter(task => task.completed).length;
const pendingTasks = totalTasks - completedTasks;

const productivity =
  totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
  return (
  <div>

    <div className="header">
      <h1>Personal Productivity Dashboard</h1>
    </div>

    <div className="container">

      <h2>Personal Productivity Dashboard</h2>

      <input
        type="text"
        placeholder="Enter task..."
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
      />

      <button className="add-btn" onClick={addTask}>
        Add Task
      </button>

      <div className="stats">
        <h3>Productivity Statistics</h3>
        <p>Total Tasks: {totalTasks}</p>
        <p>Completed Tasks: {completedTasks}</p>
        <p>Pending Tasks: {pendingTasks}</p>
        <p>Productivity: {productivity}%</p>
        <div className="progress-bar-container">
  <div
    className="progress-bar"
    style={{ width: `${productivity}%` }}
  ></div>
</div>
      </div>

      <h3>Task List</h3>

      {tasks.length === 0 ? (
        <p>No tasks added yet</p>
      ) : (
        <ul>
          {tasks.map(task => (
            <li key={task.id}>
              <span
                className={task.completed ? "completed-task" : ""}
              >
                {task.text}
              </span>

              <div>
                <button
                  className="complete-btn"
                  onClick={() => toggleComplete(task.id)}
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

    </div>

  </div>
);
}

export default Dashboard;