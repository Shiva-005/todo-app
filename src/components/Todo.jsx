import { useEffect, useState } from "react";
import './todo.css';

const Todo = () => {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setTodos([...todos, { text: inputValue, completed: false }]);
      setInputValue("");
    }
  };

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <>
    <div className="todo-form-container">
      <h1>Todo APP</h1>

      {/* Input form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a new todo..."
          onChange={handleChange}
          value={inputValue}
        />
        <button type="submit">Add</button>
      </form>

    </div>

     

      <div className="todo-container">
      <ul>
        {todos.map((todo, index) => (
          <li key={index} className={todo.completed ? "completed" : ""}>
            <button
              className="circle-btn"
              onClick={() => toggleComplete(index)}
              aria-label="Toggle Complete"
            >
              {todo.completed ? "✅" : "⭕"}
            </button>

            <span onClick={()=> toggleComplete(index)} className="todo-text">{todo.text}</span>

            <button
              onClick={() => handleDelete(index)}
              className="delete-btn"
              aria-label="Delete Todo"
            >
              <img src="./delete.png" alt="Delete" />
            </button>
          </li>
        ))}
      </ul>
      </div>
    </>
    
  );
};

export default Todo;
