import { useState } from "react";
import "./App.css";
import { ToDoProvider } from "./toDoContext/toDocontext";

function App() {
  const { todos, setTodos } = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.Now(), ...todo }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    /// finding if which todo matches with id so that i can add new todo in that id
    setTodos((prev) =>
      prev.map((prevtodo) => (prevtodo.id === id ? todo : prevtodo))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((prevtodo) => prevtodo.id !== id));
  };

  const toggleCompleteTodo = (id) => {};

  return (
    <ToDoProvider
      value={{ todos, deleteTodo, updateTodo, toggleCompleteTodo, addTodo }}
    >
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>
          <div className="mb-4">{/* Todo form goes here */}</div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
          </div>
        </div>
      </div>
    </ToDoProvider>
  );
}

export default App;
