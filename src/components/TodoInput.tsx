import { useEffect, useState } from "react";
import { TodoItems } from "./TodoItems";
import { TodoType } from "../types/todo.type";
import toast from "react-hot-toast";

export const TodoInput = () => {
  const [todo, setTodo] = useState<TodoType[]>(
    localStorage.getItem("my-todos")
      ? JSON.parse(localStorage.getItem("my-todos")!)
      : []
  );
  const [todoValue, setTodoValue] = useState("");

  useEffect(() => {
    localStorage.setItem("my-todos", JSON.stringify(todo));
  }, [todo]);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (todoValue.trim() === "") return;

    const newTodo: TodoType = {
      id: Date.now(),
      text: todoValue,
      completed: false,
    };

    setTodo((prev) => [...prev, newTodo]);
    toast.success("Todo added successfully!");
    setTodoValue("");
  };

  const handleDeleteTodo = (id: number) => {
    setTodo((prev) => prev.filter((item) => item.id !== id));
    toast.success("Todo deleted successfully!");
  };

  const handleToggleComplete = (id: number) => {
    setTodo((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const onEditTodo = (id: number, newText: string) => {
    setTodo((prev) =>
      prev.map((item) => (item.id === id ? { ...item, text: newText } : item))
    );
    toast.success("Todo updated successfully!");
  };

  return (
    <>
      <div className="my-5 flex justify-center max-md:my-0">
        <div className="py-5 px-6 w-[700px] bg-white rounded-lg max-md:w-full max-md:h-screen max-md:overflow-y-auto max-md:rounded-none">
          <h1 className="mb-2 text-center text-3xl font-[Roboto] font-semibold">
            Todo List
          </h1>
          <form className="flex items-center" onSubmit={handleAddTodo}>
            <input
              type="text"
              placeholder="Add your todo here..."
              className="py-2 px-4 outline-none bg-gray-200 rounded-tl-full rounded-bl-full w-full"
              value={todoValue}
              onChange={(e) => setTodoValue(e.target.value)}
            />
            <button
              type="submit"
              className="py-2 px-6 bg-orange-500 rounded-tr-full rounded-br-full text-white cursor-pointer"
            >
              Add
            </button>
          </form>
          <div className="mt-5 flex flex-col gap-1">
            {todo.map((item) => (
              <TodoItems
                key={item.id}
                todo={item}
                onDelete={handleDeleteTodo}
                onToggleComplete={handleToggleComplete}
                onEditTodo={onEditTodo}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
