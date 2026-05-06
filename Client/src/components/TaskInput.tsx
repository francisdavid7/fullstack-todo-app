import { useState, type SyntheticEvent } from "react";
import { useTodo } from "../hooks/UseTodo";

export const TaskInput = () => {
  const [task, setTask] = useState("");

  const { addTodo, setTRefetch } = useTodo();

  const handleAddTodo = async (e: SyntheticEvent) => {
    e.preventDefault();

    if (!task) return;

    try {
      await addTodo(task);
      setTRefetch((prev) => !prev);
      setTask("");
    } catch (error: any) {
      console.log(error.response.data);
    }
  };
  return (
    <form
      onSubmit={handleAddTodo}
      className="flex items-center justify-between border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl px-5 py-4 hover:border-purple-500 transition"
    >
      <input
        onChange={(e) => setTask(e.target.value)}
        className="grow text-gray-400 focus:outline-0"
        type="text"
        value={task}
        placeholder="+ Add a new task..."
      />
      <span className="text-xs text-gray-500 border border-white/10 px-2 py-1 rounded-md">
        CMD Enter
      </span>
    </form>
  );
};
