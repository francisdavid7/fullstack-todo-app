import {
  createContext,
  useContext,
  useEffect,
  useState,
  type SetStateAction,
} from "react";
import api from "../services/axiosInstance";

interface TodoContextTypes {
  todos: (string | boolean)[] | null;
  addTodo: (data: string) => Promise<any>;
  fetchTodos: () => Promise<any>;
  refetch: boolean;
  setTRefetch: React.Dispatch<SetStateAction<boolean>>;
  updateTodo: (id: string, data: number) => Promise<any>;
}

const TodoContext = createContext<TodoContextTypes | null>(null);

export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  const [todos, setTodos] = useState<(string | boolean)[] | null>(null);
  const [refetch, setTRefetch] = useState(false);

  // Get all todo
  const fetchTodos = async () => {
    try {
      const res = await api.get("/todo");
      console.log(res.data.data);
      setTodos(res.data.data);
    } catch (error: any) {
      if (error.response) {
        console.log(error.response.data.message);
      }
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [refetch]);

  // Add todo
  const addTodo = async (data: string) => {
    const res = await api.post("/todo", { task: data });
    return res.data;
  };

  // update to do
  const updateTodo = async (id: string, data: number) => {
    const res = await api.put(`todo/${id}`, { completed: data });
    return res.data;
  };

  // Delete todo

  return (
    <TodoContext.Provider
      value={{ todos, fetchTodos, addTodo, refetch, setTRefetch, updateTodo }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export const useTodo = () => {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("use todo must be used withtin the context provider");
  }

  return context;
};
