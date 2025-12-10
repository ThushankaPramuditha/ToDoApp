import { useState } from "react";
import { createTask } from "../services/taskService";

interface Props {
  onTaskCreated: () => void;
}

const TaskForm = ({ onTaskCreated }: Props) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async () => {
    if (!title.trim()) return;

    await createTask({ title, description });

    setTitle("");
    setDescription("");
    onTaskCreated();
  };

  return (
    <div style={{ marginBottom: "30px", paddingBottom: "30px", borderBottom: "1px solid #eee" }}>
      <h2 style={{ color: "#333", marginBottom: "20px", fontSize: "1.3em", fontWeight: "600" }}>Create Task</h2>

      <input
        type="text"
        placeholder="Task title"
        style={{
          width: "100%",
          padding: "12px 15px",
          marginBottom: "12px",
          border: "2px solid #b3d9e8",
          borderRadius: "6px",
          fontSize: "1em",
          boxSizing: "border-box",
          transition: "border-color 0.2s, background-color 0.2s",
          outline: "none",
          backgroundColor: "#f0f8fc",
        }}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "#4a90e2";
          e.currentTarget.style.backgroundColor = "#ffffff";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "#b3d9e8";
          e.currentTarget.style.backgroundColor = "#f0f8fc";
        }}
      />

      <textarea
        placeholder="Task description"
        style={{
          width: "100%",
          padding: "12px 15px",
          marginBottom: "16px",
          border: "1px solid #ddd",
          borderRadius: "6px",
          fontSize: "1em",
          boxSizing: "border-box",
          minHeight: "100px",
          fontFamily: "inherit",
          transition: "border-color 0.2s",
          outline: "none",
        }}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        onFocus={(e) => (e.currentTarget.style.borderColor = "#667eea")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "#ddd")}
      />

      <button
        onClick={handleSubmit}
        style={{
          width: "100%",
          padding: "12px 20px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontSize: "1em",
          fontWeight: "600",
          cursor: "pointer",
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 5px 20px rgba(102, 126, 234, 0.4)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        + Add Task
      </button>
    </div>
  );
};

export default TaskForm;
