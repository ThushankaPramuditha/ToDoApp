import { useEffect, useState } from "react";
import type { Task } from "./types/Task";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { getTasks } from "./services/taskService";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#e8f2f9",
        padding: "40px 20px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
          padding: "40px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#333",
            marginBottom: "10px",
            fontSize: "2.5em",
            fontWeight: "600",
          }}
        >
          Task Manager
        </h1>
        <p
          style={{
            textAlign: "center",
            color: "#888",
            marginBottom: "30px",
            fontSize: "0.95em",
          }}
        >
          Stay organized and productive
        </p>

        <TaskForm onTaskCreated={loadTasks} />

        <TaskList tasks={tasks} onTaskUpdated={loadTasks} />
      </div>
    </div>
  );
}

export default App;
