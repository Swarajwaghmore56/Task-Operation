import { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add Todo
  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { text: task, completed: false }]);
    setTask("");
  };

  // Delete Todo
  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  // Toggle Complete
  const toggleComplete = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg border-0 rounded-4 p-4">

            {/* Header */}
            <h2 className="text-center fw-bold mb-3">📝 Todo Manager</h2>

            <p className="text-center text-muted mb-4">
              Total: {todos.length} | Completed: {todos.filter(t => t.completed).length}
            </p>

            {/* Input */}
            <div className="input-group mb-3">
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Enter your task..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
              <button onClick={addTodo} className="btn btn-success">
                ➕ Add
              </button>
            </div>

            {/* Empty State */}
            {todos.length === 0 && (
              <p className="text-center text-muted mt-3">
                No tasks yet 🚀
              </p>
            )}

            {/* Todo List */}
            <ul className="list-group">
              {todos.map((todo, index) => (
                <li
                  key={index}
                  className={`list-group-item d-flex justify-content-between align-items-center rounded-3 mb-2 shadow-sm ${todo.completed ? "bg-light text-decoration-line-through" : ""
                    }`}
                >
                  <span
                    onClick={() => toggleComplete(index)}
                    style={{ cursor: "pointer" }}
                  >
                    {todo.text}
                  </span>

                  <button
                    onClick={() => deleteTodo(index)}
                    className="btn btn-danger btn-sm"
                  >
                    ❌
                  </button>
                </li>
              ))}
            </ul>

            {/* Footer */}
            <p className="text-center text-muted mt-4" style={{ fontSize: "14px" }}>
              Built with ❤️ using React & Bootstrap
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;