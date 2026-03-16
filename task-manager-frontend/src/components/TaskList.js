import React from "react";
import TaskItem from "./TaskItem";
import "./TaskList.css";

function TaskList({ tasks, handleEdit, handleDelete, handleToggle }) {
    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = tasks.filter(task => !task.completed).length;

    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">📭</div>
                <h3>No tasks yet</h3>
                <p>Create your first task to get started!</p>
            </div>
        );
    }

    return (
        <div className="task-list-container">
            <div className="task-stats">
                <div className="stat-item">
                    <span className="stat-label">Total</span>
                    <span className="stat-value total">{tasks.length}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Pending</span>
                    <span className="stat-value pending">{pendingTasks}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Completed</span>
                    <span className="stat-value completed">{completedTasks}</span>
                </div>
            </div>

            <div className="tasks-grid">
                {tasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        handleEdit={handleEdit}
                        handleDelete={handleDelete}
                        handleToggle={handleToggle}
                    />
                ))}
            </div>
        </div>
    );
}

export default TaskList;