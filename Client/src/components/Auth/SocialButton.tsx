const SocialButton = ({ label }: { label: string }) => (
  <button className="flex items-center justify-center gap-2 w-full border border-gray-700 rounded-xl py-3 text-gray-300 hover:bg-[#1a1a1a] transition">
    {label}
  </button>
);

export default SocialButton;
