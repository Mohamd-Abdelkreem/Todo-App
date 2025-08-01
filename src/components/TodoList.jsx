import TodoItem from "./TodoItem";
function TodoList({ todoList, setTodoList }) {
  function handleOnMark(id) {
    const editMrk = todoList.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }
      return todo;
    });
    setTodoList(editMrk);
  }

  return (
    <div className="bg-white rounded-lg place-self-center w-12/12 max-w-md max-h-[330px] overflow-auto flex flex-col p-3 custom-scrollbar">
      {todoList.map((todo) => (
        <TodoItem
          key={todo.id}
          todoList={todoList}
          todo={todo}
          setTodoList={setTodoList}
          handleOnMark={handleOnMark}
        />
      ))}
    </div>
  );
}

export default TodoList;
