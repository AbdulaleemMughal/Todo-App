import { Edit, X } from "lucide-react";
import { TodoType } from "../types/todo.type";

type TodoItemsProps = {
  todo: TodoType;
  onDelete: (id: number) => void;
  onToggleComplete: (id: number) => void;
  onEditTodo: (id: number, newText: string) => void;
};

export const TodoItems = ({
  todo,
  onDelete,
  onToggleComplete,
  onEditTodo,
}: TodoItemsProps) => {
  return (
    <>
      <div
        className={`flex items-center justify-between rounded-full py-2 px-4 bg-gray-200`}
      >
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            className="w-4 h-4"
            checked={todo.completed}
            onChange={() => onToggleComplete(todo.id)}
          />
          <span
            className={`font-[Roboto] ${todo.completed ? "line-through" : ""}`}
          >
            {todo.text}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <span
            onClick={() => onDelete(todo.id)}
            className="p-1 rounded-full hover:bg-gray-300 cursor-pointer"
          >
            <X size={20} color="red" />
          </span>
          <span
            onClick={() => {
              const newText = prompt("Write new todo:", todo.text);
              if (newText !== null && newText.trim() !== "") {
                onEditTodo(todo.id, newText);
              }
            }}
            className="p-2 rounded-full hover:bg-gray-300 cursor-pointer"
          >
            <Edit size={18} color="blue" />
          </span>
        </div>
      </div>
    </>
  );
};
