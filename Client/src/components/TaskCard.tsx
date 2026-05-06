type TaskProps = {
  title: string;
  //   tag?: string;
  //   date?: string;
  completed?: boolean;
  onClick: () => Promise<any>;
};

export const TaskCard = ({ title, completed, onClick }: TaskProps) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center justify-between border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl px-5 py-4 transition-all duration-300 ${completed ? "opacity-50 pointer-events-none" : "hover:border-purple-500 cursor-pointer"}`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`w-5 h-5 rounded-full border flex items-center justify-center ${
            completed ? "bg-purple-500 border-purple-500" : "border-gray-500"
          }`}
        >
          {completed && <div className="w-2 h-2 bg-white rounded-full" />}
        </div>

        <div>
          <p
            className={`text-sm ${completed ? "line-through text-gray-500" : "text-white"}`}
          >
            {title}
          </p>

          <div className="flex gap-2 text-xs text-gray-400 mt-1">
            {/* {date && <span>{date}</span>} */}
            {/* {tag && (
              <span className="bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full">
                {tag}
              </span>
            )} */}
          </div>
        </div>
      </div>
    </div>
  );
};
