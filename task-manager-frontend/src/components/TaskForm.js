import React from "react";
import "./TaskForm.css";

function TaskForm({
                      title,
                      description,
                      setTitle,
                      setDescription,
                      handleSubmit,
                      editingTaskId,
                      setEditingTaskId,  // Add this line
                  }) {
    return (
        <div className="task-form-container">
            <h2 className="form-title">
                {editingTaskId ? "✏️ Edit Task" : "➕ Create New Task"}
            </h2>
            <form onSubmit={handleSubmit} className="task-form">
                <div className="form-group">
                    <label htmlFor="title">Task Title</label>
                    <input
                        id="title"
                        type="text"
                        placeholder="Enter a descriptive title..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="form-input"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        placeholder="Add more details about this task..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="form-textarea"
                        rows="4"
                    />
                </div>

                <div className="form-actions">
                    {editingTaskId && (
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() => {
                                setTitle("");
                                setDescription("");
                                setEditingTaskId(null);  // Now this will work
                            }}
                        >
                            Cancel
                        </button>
                    )}
                    <button type="submit" className="submit-button">
                        {editingTaskId ? "Update Task" : "Add Task"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default TaskForm;