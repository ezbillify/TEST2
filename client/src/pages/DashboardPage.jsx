import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import {
  createTask,
  deleteTask,
  fetchTasks as fetchTasksRequest,
  updateTask
} from "../services/taskService";
import { clearSession, getStoredUser } from "../utils/auth";
import { getErrorMessage } from "../utils/error";

function DashboardPage() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingTaskId, setDeletingTaskId] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [currentUser] = useState(getStoredUser());

  const fetchTasks = async () => {
    setLoading(true);

    try {
      const response = await fetchTasksRequest();
      setTasks(response.data.tasks);
    } catch (error) {
      if (error.response?.status === 401) {
        handleLogout();
        return;
      }

      setMessage({
        type: "error",
        text: getErrorMessage(error, "Failed to load tasks")
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleLogout = () => {
    clearSession();
    navigate("/login");
  };

  const handleCreateTask = async (payload, resetForm) => {
    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await createTask(payload);
      setTasks((current) => [response.data.task, ...current]);
      setMessage({ type: "success", text: response.message });
      resetForm();
    } catch (error) {
      setMessage({
        type: "error",
        text: getErrorMessage(error, "Failed to create task")
      });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateTask = async (payload) => {
    if (!editingTask) {
      return;
    }

    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await updateTask(editingTask.id, payload);
      setTasks((current) =>
        current.map((task) => (task.id === editingTask.id ? response.data.task : task))
      );
      setEditingTask(null);
      setMessage({ type: "success", text: response.message });
    } catch (error) {
      setMessage({
        type: "error",
        text: getErrorMessage(error, "Failed to update task")
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    setDeletingTaskId(taskId);
    setMessage({ type: "", text: "" });

    try {
      const response = await deleteTask(taskId);
      setTasks((current) => current.filter((task) => task.id !== taskId));
      setMessage({ type: "success", text: response.message });
    } catch (error) {
      setMessage({
        type: "error",
        text: getErrorMessage(error, "Failed to delete task")
      });
    } finally {
      setDeletingTaskId("");
    }
  };

  return (
    <main className="dashboard-layout">
      <header className="dashboard-header">
        <div>
          <h1>Task Dashboard</h1>
          <p>
            Signed in as {currentUser?.name || "User"} ({currentUser?.role || "user"})
          </p>
        </div>
        <button type="button" className="button-secondary" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {message.text ? <div className={`alert alert-${message.type}`}>{message.text}</div> : null}

      <section className="dashboard-grid">
        <div>
          <h2>{editingTask ? "Edit task" : "Create task"}</h2>
          <TaskForm
            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
            loading={saving}
            initialValues={
              editingTask
                ? {
                    title: editingTask.title,
                    description: editingTask.description || "",
                    status: editingTask.status
                  }
                : undefined
            }
            submitLabel={editingTask ? "Update task" : "Create task"}
            onCancel={editingTask ? () => setEditingTask(null) : undefined}
          />
        </div>

        <div>
          <div className="section-header">
            <h2>Tasks</h2>
            <button type="button" className="button-secondary" onClick={fetchTasks} disabled={loading}>
              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>

          {loading ? (
            <div className="panel empty-state">
              <p>Loading tasks...</p>
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              onEdit={setEditingTask}
              onDelete={handleDeleteTask}
              deletingTaskId={deletingTaskId}
              currentUser={currentUser}
            />
          )}
        </div>
      </section>
    </main>
  );
}

export default DashboardPage;
