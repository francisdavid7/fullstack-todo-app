const Input = ({
  label,
  type = "text",
  placeholder,
  name,
  onChange,
  value,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  name?: string;
  onChange?: (e: any) => void;
  value?: string;
}) => {
  return (
    <div className="space-y-2">
      <label className="text-sm text-gray-400">{label}</label>
      <div className="flex items-center bg-[#111] border border-gray-700 rounded-xl px-4 py-3 focus-within:border-purple-500 transition">
        <input
          type={type}
          placeholder={placeholder}
          name={name}
          onChange={onChange}
          value={value}
          className="bg-transparent outline-none w-full text-white placeholder-gray-500"
        />
      </div>
    </div>
  );
};

export default Input;
