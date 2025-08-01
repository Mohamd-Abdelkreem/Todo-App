import React, { useEffect, useRef, useState } from "react";
import todo_icon from "../assets/todo_icon.png";
import TodoList from "./TodoList";

const Todo = () => {
  const inputRef = useRef();
  const [todoList, setTodoList] = useState([]);

  const saveToLocalStorage = (todos) => {
    try {
      localStorage.setItem("todoList", JSON.stringify(todos));
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  };

  const loadFromLocalStorage = () => {
    try {
      const savedTodos = localStorage.getItem("todoList");
      if (savedTodos) {
        return JSON.parse(savedTodos);
      }
    } catch (error) {
      console.error("Error loading from localStorage:", error);
    }
    return [];
  };

  useEffect(() => {
    const savedTodos = loadFromLocalStorage();
    console.log("savedTodos", savedTodos);
    if (savedTodos.length > 0) {
      setTodoList(savedTodos);
    }
  }, []);

  useEffect(() => {
    console.log("todoList", todoList);
    saveToLocalStorage(todoList);
  }, [todoList]);

  function handleOnAddTask(event) {
    event.preventDefault();
    const task = inputRef.current.value.trim();
    if (task) {
      setTodoList([
        ...todoList,
        {
          completed: false,
          deleted: false,
          id: crypto.randomUUID(),
          edit: false,
          text: task,
        },
      ]);
      inputRef.current.value = "";
    }
  }

  return (
    <div className="bg-white rounded-lg place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px]">
      {/*----------- Title ---------- */}
      <div className="flex items-center mt-7 gap-2">
        <img src={todo_icon} alt="Todo Icon" className="w-10 h-10" />
        <h2 className="text-3xl font-semibold">To-Do List</h2>
      </div>
      {/*----------- Input Box ---------- */}

      <form
        className="flex items-center gap-2 my-7 bg-gray-200 rounded-full w-full max-w-[410px]"
        onSubmit={handleOnAddTask}
      >
        <input
          ref={inputRef}
          type="text"
          placeholder="Add a new task..."
          className="flex-grow p-3 bg-transparent outline-none border-0 h-11 pl-4 pr-2 placeholder:text-slate-600 min-w-0"
          style={{ width: "0", flexBasis: "0", flexGrow: 1 }}
        />
        <button
          type="submit"
          className="flex-shrink-0 bg-blue-500 text-white rounded-full px-4 py-2 border-none h-11  text-large font-semibold hover:bg-blue-600 transition-colors cursor-pointer"
          style={{ minWidth: "80px" }}
        >
          Add Task
        </button>
      </form>

      {/*----------- Task List ---------- */}
      <div>
        <TodoList todoList={todoList} setTodoList={setTodoList} />
      </div>
    </div>
  );
};

export default Todo;
