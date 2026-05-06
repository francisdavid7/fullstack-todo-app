import { useAuth } from "../hooks/UseAuth";

export const Navbar = () => {
  const { user } = useAuth();

  if (!user) return;

  return (
    <div className="flex items-center justify-between px-10 py-4 bg-[#0a0a0f]/80 backdrop-blur-md border-b border-white/10">
      <h1 className="text-xl font-semibold bg-linear-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
        FocusFlow
      </h1>

      <div className="flex gap-8 text-sm text-gray-400">
        <span className="text-white">Dashboard</span>
        <span className="hover:text-white">Calendar</span>
        <span className="hover:text-white">Projects</span>
        <span className="hover:text-white">Archive</span>
      </div>

      <div className="flex items-center gap-4">
        <input
          placeholder="Search tasks..."
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-purple-500"
        />
        <div className="flex items-center justify-center font-black w-9 h-9 rounded-full bg-linear-to-r from-purple-500 to-blue-500">
          {user.fullName[0]}
        </div>
      </div>
    </div>
  );
};
