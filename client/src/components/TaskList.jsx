function TaskList({ tasks, onEdit, onDelete, deletingTaskId, currentUser }) {
  if (!tasks.length) {
    return (
      <div className="panel empty-state">
        <p>No tasks found.</p>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <article key={task.id} className="panel task-card">
          <div className="task-card-header">
            <div>
              <h3>{task.title}</h3>
              <span className={`status status-${task.status}`}>{task.status.replace("_", " ")}</span>
            </div>
            <div className="task-actions">
              <button type="button" className="button-secondary" onClick={() => onEdit(task)}>
                Edit
              </button>
              <button
                type="button"
                className="button-danger"
                onClick={() => onDelete(task.id)}
                disabled={deletingTaskId === task.id}
              >
                {deletingTaskId === task.id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>

          <p>{task.description || "No description provided."}</p>

          <div className="task-meta">
            <span>Owner: {task.user?.name || currentUser?.name || "Unknown"}</span>
            <span>Role: {task.user?.role || currentUser?.role || "user"}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export default TaskList;
