import type { Task } from "../types/Task";
import { markTaskCompleted } from "../services/taskService";

interface Props {
  tasks: Task[];
  onTaskUpdated: () => void;
}

const TaskList = ({ tasks, onTaskUpdated }: Props) => {
  const completeTask = async (id: number) => {
    await markTaskCompleted(id);
    onTaskUpdated();
  };

  // Filter incomplete tasks and show only the 5 most recent
  const incompleteTasks = tasks
    .filter((task) => !task.completed)
    .slice(0, 5);

  return (
    <div>
      <h2 style={{ color: "#333", marginBottom: "20px", fontSize: "1.3em", fontWeight: "600" }}>
        Active Tasks ({incompleteTasks.length}/5)
      </h2>

      {incompleteTasks.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "40px 20px",
            color: "#999",
          }}
        >
          <p style={{ fontSize: "1.1em" }}>No tasks yet. Create one to get started.</p>
        </div>
      ) : (
        incompleteTasks.map((task) => (
          <div
            key={task.id}
            style={{
              border: "2px solid #b3d9e8",
              padding: "18px",
              borderRadius: "8px",
              marginBottom: "12px",
              background: "#f0f8fc",
              transition: "all 0.2s",
              boxShadow: "0 2px 4px rgba(74, 144, 226, 0.08)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(74, 144, 226, 0.15)";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.borderColor = "#4a90e2";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 2px 4px rgba(74, 144, 226, 0.08)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor = "#b3d9e8";
            }}
          >
            <h3 style={{ color: "#333", marginBottom: "8px", marginTop: "0", fontSize: "1.1em" }}>
              {task.title}
            </h3>
            <p style={{ color: "#666", margin: "8px 0 15px 0" }}>
              {task.description}
            </p>

            <button
              onClick={() => completeTask(task.id)}
              style={{
                padding: "8px 16px",
                background: "#4a90e2",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "0.95em",
                fontWeight: "600",
                transition: "background 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#357abd";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(74, 144, 226, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#4a90e2";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Mark Complete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default TaskList;
