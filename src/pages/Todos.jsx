import "./todo.css";
import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const navigate = useNavigate();

  // ✅ Fetch Todos
  const fetchTodos = async () => {
    try {
      const res = await API.get("/todos");
      setTodos(res.data);
    } catch {
      alert("Session expired. Login again.");
      navigate("/login");
    }
  };

  // ✅ Add Todo
  const addTodo = async () => {
    if (!title) return;
    await API.post("/todos", { title });
    setTitle("");
    fetchTodos();
  };

  // ✅ Toggle Complete
  const toggleTodo = async (id, completed) => {
    await API.put(`/todos/${id}`, { completed: !completed });
    fetchTodos();
  };

  // ✅ Delete Todo
  const deleteTodo = async (id) => {
    await API.delete(`/todos/${id}`);
    fetchTodos();
  };

  // ✅ Logout
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="page">
      <div className="card">
        <div className="header">
          <h2>✅ My Todos</h2>
          <button className="logout" onClick={logout}>
            Logout
          </button>
        </div>

        {/* Add Todo */}
        <div className="addBox">
          <input
            value={title}
            placeholder="Enter new todo..."
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="addBtn" onClick={addTodo}>
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="list">
          {todos.map((t) => (
            <li key={t._id} className="todoItem">
              <span
                className={t.completed ? "done" : ""}
                onClick={() => toggleTodo(t._id, t.completed)}
              >
                {t.title}
              </span>

              <button
                className="deleteBtn"
                onClick={() => deleteTodo(t._id)}
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
