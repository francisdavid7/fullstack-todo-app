import { Navbar } from "../components/Navbar";
import { TaskInput } from "../components/TaskInput";
import { TaskTabs } from "../components/TaskTabs";
import { TaskCard } from "../components/TaskCard";
// import { WeeklyMomentum } from "../components/WeeklyMomentum";
// import { DailyGoal } from "../components/DailyGoal";
import { FloatingButton } from "../components/FloatingButton";
import { useAuth } from "../hooks/UseAuth";
import { useTodo } from "../hooks/UseTodo";

const Dashboard = () => {
  const { user } = useAuth();
  const { todos, fetchTodos, updateTodo } = useTodo();

  if (!user) return;

  const handleTodoUpdate = async (id: string) => {
    try {
      const result = await updateTodo(id, 1);
      fetchTodos();
      console.log(result);
    } catch (error: any) {
      console.log(error.response);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white">
      <Navbar />

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-semibold">
            Howdy, {user.fullName?.split(" ")[0]}!
          </h1>
          <p className="text-gray-400 mt-2">
            {todos?.length > 0 ? (
              <span>
                You have <span className="font-bold">{todos?.length}</span>{" "}
                {todos?.length > 1 ? "tasks" : "task"} to complete today.
              </span>
            ) : (
              <span>
                You don't have any task currently. Start adding tasks to set
                your daily goals
              </span>
            )}
          </p>
        </div>

        <TaskInput />
        <TaskTabs />

        <div className="space-y-4">
          {todos?.map((todo) => (
            <TaskCard
              onClick={() => handleTodoUpdate(todo.id)}
              key={todo.id}
              title={todo.todo}
              completed={todo.completed}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* <WeeklyMomentum /> */}
          {/* <DailyGoal /> */}
        </div>
      </div>

      <FloatingButton />
    </div>
  );
};

export default Dashboard;
