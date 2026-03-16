import React, { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
} from "./services/taskService";
import "./App.css"; // We'll create this CSS file

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        setIsLoading(true);
        try {
            const response = await getAllTasks();
            setTasks(response.data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingTaskId) {
                const existingTask = tasks.find((task) => task.id === editingTaskId);

                await updateTask(editingTaskId, {
                    ...existingTask,
                    title,
                    description,
                });

                setEditingTaskId(null);
            } else {
                await createTask({
                    title,
                    description,
                    completed: false,
                });
            }

            setTitle("");
            setDescription("");
            fetchTasks();
        } catch (error) {
            console.error("Error saving task:", error);
        }
    };

    const handleEdit = (task) => {
        setTitle(task.title);
        setDescription(task.description);
        setEditingTaskId(task.id);
        // Scroll to form smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            try {
                await deleteTask(id);
                fetchTasks();
            } catch (error) {
                console.error("Error deleting task:", error);
            }
        }
    };

    const handleToggle = async (id) => {
        try {
            await toggleTaskCompletion(id);
            fetchTasks();
        } catch (error) {
            console.error("Error toggling task:", error);
        }
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>
                    <span className="header-icon">📋</span>
                    Task Manager
                </h1>
                <p className="header-subtitle">Organize your tasks efficiently</p>
            </header>

            <main className="app-main">
                <TaskForm
                    title={title}
                    description={description}
                    setTitle={setTitle}
                    setDescription={setDescription}
                    handleSubmit={handleSubmit}
                    editingTaskId={editingTaskId}
                />

                {isLoading ? (
                    <div className="loading-container">
                        <div className="loading-spinner"></div>
                        <p>Loading tasks...</p>
                    </div>
                ) : (
                    <TaskList
                        tasks={tasks}
                        handleEdit={handleEdit}
                        handleDelete={handleDelete}
                        handleToggle={handleToggle}
                    />
                )}
            </main>

            <footer className="app-footer">
                <p>{tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} total</p>
            </footer>
        </div>
    );
}

export default App;