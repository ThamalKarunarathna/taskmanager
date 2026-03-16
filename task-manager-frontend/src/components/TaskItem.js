import React from "react";
import "./TaskItem.css";

function TaskItem({ task, handleEdit, handleDelete, handleToggle }) {
    const priorityColors = {
        high: "#ff4757",
        medium: "#ffa502",
        low: "#26de81"
    };

    // You can add priority field to your tasks or remove this
    const priority = task.priority || "medium";

    return (
        <li className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div className="task-content">
                <div className="task-header">
                    <div className="task-title-section">
                        <h3 className="task-title">{task.title}</h3>
                        <span className="task-priority" style={{ backgroundColor: priorityColors[priority] }}>
              {priority}
            </span>
                    </div>
                    <span className={`task-status ${task.completed ? 'status-completed' : 'status-pending'}`}>
            {task.completed ? '✓ Completed' : '○ Pending'}
          </span>
                </div>

                {task.description && (
                    <p className="task-description">{task.description}</p>
                )}

                <div className="task-footer">
                    {/* Fix: Convert id to string before using slice */}
                    <span className="task-id">ID: {String(task.id).slice(0, 8)}</span>
                    <div className="task-actions">
                        <button
                            onClick={() => handleToggle(task.id)}
                            className={`action-button toggle-button ${task.completed ? 'incomplete' : 'complete'}`}
                            title={task.completed ? "Mark as incomplete" : "Mark as complete"}
                        >
                            {task.completed ? '↩ Undo' : '✓ Complete'}
                        </button>
                        <button
                            onClick={() => handleEdit(task)}
                            className="action-button edit-button"
                            title="Edit task"
                        >
                            ✏️ Edit
                        </button>
                        <button
                            onClick={() => handleDelete(task.id)}
                            className="action-button delete-button"
                            title="Delete task"
                        >
                            🗑️ Delete
                        </button>
                    </div>
                </div>
            </div>
        </li>
    );
}

export default TaskItem;