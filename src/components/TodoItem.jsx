import React, { useState } from "react";
import tick from "../assets/tick.png";
import notTick from "../assets/not_tick.png";
import deleteIcon from "../assets/delete.png";
import editIcon from "../assets/edit.png";
import complete from "../assets/check-mark.png";
function TodoItem({ todo, todoList, setTodoList, handleOnMark }) {
  const [editFormInput, setEditFormInput] = useState(todo.text);
  function handleOnDeleteTask(id) {
    setTodoList(
      todoList
        .map((todo) => {
          return { ...todo, edit: false };
        })
        .filter((todo) => todo.id !== id)
    );
  }
  function handleOnClickEdit(id) {
    const updatedTodoList = todoList.map((todo) => {
      if (todo.id === id) {
        return { ...todo, edit: true };
      }
      return { ...todo, edit: false };
    });
    setTodoList(updatedTodoList);
  }
  function handleOnSubmitChanges(e) {
    e.preventDefault();
    handleOnSaveChanges(todo.id);
  }
  function handleOnChangeEditFormInput(e) {
    const updatedText = e.target.value;
    setEditFormInput(updatedText);
  }
  function handleOnSaveChanges(id) {
    const updatedTodoList = todoList.map((todo) => {
      if (todo.id === id) {
        return { ...todo, text: editFormInput, edit: false };
      }
      return todo;
    });
    setTodoList(updatedTodoList);
  }

  return todo.edit ? (
    <form
      className="flex items-center gap-2 w-full max-w-[410px] mb-[10px]"
      onSubmit={handleOnSubmitChanges}
    >
      <input
        className="flex-grow border h-[40px] border-gray-300 p-2 rounded-[8px] focus:outline-none focus:border-blue-500 min-w-0"
        type="text"
        value={editFormInput}
        onChange={handleOnChangeEditFormInput}
        style={{ width: "0", flexBasis: "0", flexGrow: 1 }}
      />
      <button
        type="submit"
        className="flex-shrink-0 bg-blue-500 hover:bg-blue-600 rounded-2xl p-2 flex items-center justify-center"
        style={{ height: "40px", width: "40px" }}
      >
        <img src={complete} alt="Save" className="w-5 h-5 cursor-pointer" />
      </button>
    </form>
  ) : (
    <div className="flex items-center mb-4 ">
      <img
        src={todo.completed ? tick : notTick}
        alt="Tick"
        className="w-5 h-5 mr-2 cursor-pointer"
        onClick={() => handleOnMark(todo.id)}
      />
      <span
        onClick={() => handleOnMark(todo.id)}
        className={`text-gray-800 max-w-[300px] overflow-hidden cursor-pointer ${
          todo.completed ? "line-through" : ""
        }`}
      >
        {todo.text}
      </span>
      <div className="flex items-center gap-2 ml-auto">
        <button className="ml-auto" onClick={() => handleOnDeleteTask(todo.id)}>
          <img
            src={deleteIcon}
            alt="Delete"
            className="w-5 h-5 hover:opacity-75 cursor-pointer"
          />
        </button>
        <img
          src={editIcon}
          alt="Edit"
          className="w-5 h-5 mr-2 cursor-pointer"
          onClick={() => handleOnClickEdit(todo.id)}
        />
      </div>
    </div>
  );
}
export default TodoItem;
