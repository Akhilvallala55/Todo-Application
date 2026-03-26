import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const API = "http://localhost:5000";
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      const res = await fetch(`${API}/api/todo/getAllTodos`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message);
        return;
      }

      setTodos(data);
    } catch (error) {
      console.log(error);
      setError("failed to fetch todos");
    }
  };
  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAdd = async () => {
    if (!title.trim()) {
      setError("Enter a todo");
      return;
    }
    try {
      setError("");
      const res = await fetch(`${API}/api/todo/addtodo`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
      }
      console.log(data);

      setTitle("");
      fetchTodos();
    } catch (error) {
      setError("Error");
    }
  };

  const handleUpdate = async (id, completed) => {
    try {
      setError("");
      const res = await fetch(`${API}/api/todo/updateTodo/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ completed: !completed }),
      });
      const data = await res.json();
      console.log(data);
      fetchTodos();
    } catch (error) {
      console.log(error);
      setError("update error");
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API}/api/todo/deleteTodo/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      console.log(data);
      fetchTodos();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow p-4 flex justify-between">
        <h1 className="text-xl font-bold">Welcome, {user?.name} 👋</h1>
        <button
          className="text-red-500"
          onClick={() => {
            localStorage.clear();
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>

      <div className="max-w-2xl mx-auto mt-6 px-4">
        {/* Create Todo */}
        <div className="bg-white p-4 rounded-xl shadow mb-6">
          <h2 className="font-semibold mb-3">Create Todo</h2>

          <div className="flex gap-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Enter todo..."
              className="flex-1 border px-3 py-2 rounded-lg"
            />
            <button
              className="bg-blue-500 text-white px-4 rounded-lg"
              onClick={handleAdd}
            >
              Add
            </button>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold mb-4">My Todos</h2>

          {todos.length === 0 ? (
            <p className="text-gray-500 text-center">No todos yet</p>
          ) : (
            todos.map((todo) => (
              <div
                key={todo._id}
                className="flex justify-between items-center border-b py-2"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleUpdate(todo._id, todo.completed)}
                  />
                  <span
                    className={`${
                      todo.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {todo.title}
                  </span>
                </div>

                <button
                  onClick={() => handleDelete(todo._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
