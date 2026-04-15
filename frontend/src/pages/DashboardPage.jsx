import { useEffect, useState } from "react";
import { createTask, deleteTask, getTasks, updateTask } from "../api";

const DashboardPage = ({ token, user, onLogout, onMessage }) => {
  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState({ title: "", description: "" });
  const [editingTaskId, setEditingTaskId] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchTasks = async () => {
      try {
        const response = await getTasks(token);
        if (isMounted) {
          setTasks(response.data || []);
        }
      } catch (error) {
        if (isMounted) {
          onMessage({ type: "error", text: error.message });
        }
      }
    };

    fetchTasks();

    return () => {
      isMounted = false;
    };
  }, [token, onMessage]);

  const loadTasks = async () => {
    try {
      const response = await getTasks(token);
      setTasks(response.data || []);
    } catch (error) {
      onMessage({ type: "error", text: error.message });
    }
  };

  const handleChange = (event) => {
    setTaskForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editingTaskId) {
        await updateTask(editingTaskId, taskForm, token);
        onMessage({ type: "success", text: "Task updated" });
      } else {
        await createTask(taskForm, token);
        onMessage({ type: "success", text: "Task created" });
      }
      setTaskForm({ title: "", description: "" });
      setEditingTaskId(null);
      loadTasks();
    } catch (error) {
      onMessage({ type: "error", text: error.message });
    }
  };

  const handleEdit = (task) => {
    setEditingTaskId(task._id);
    setTaskForm({
      title: task.title,
      description: task.description || "",
    });
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id, token);
      onMessage({ type: "success", text: "Task deleted" });
      loadTasks();
    } catch (error) {
      onMessage({ type: "error", text: error.message });
    }
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setTaskForm({ title: "", description: "" });
  };

  return (
    <div className="card dashboard">
      <div className="dashboard-header">
        <div>
          <h2>Dashboard</h2>
          <p>
            Signed in as {user?.name} ({user?.role})
          </p>
        </div>
        <button onClick={onLogout} type="button">
          Logout
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Task title" value={taskForm.title} onChange={handleChange} required />
        <textarea
          name="description"
          placeholder="Task description"
          value={taskForm.description}
          onChange={handleChange}
          rows={3}
        />
        <div className="actions">
          <button type="submit">{editingTaskId ? "Update Task" : "Add Task"}</button>
          {editingTaskId && (
            <button type="button" className="secondary" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <ul className="task-list">
        {tasks.length === 0 ? (
          <li className="empty">No tasks yet.</li>
        ) : (
          tasks.map((task) => (
            <li key={task._id}>
              <div>
                <strong>{task.title}</strong>
                <p>{task.description || "No description"}</p>
              </div>
              <div className="actions">
                <button className="secondary" onClick={() => handleEdit(task)} type="button">
                  Edit
                </button>
                <button className="danger" onClick={() => handleDelete(task._id)} type="button">
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default DashboardPage;
