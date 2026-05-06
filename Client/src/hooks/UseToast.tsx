interface ToastType {
  toastMessage: string;
  type: "error" | "success";
  showToast: boolean;
  className: string;
}

const UseToast = ({
  toastMessage,
  type,
  showToast,
  className = "",
}: ToastType) => {
  return (
    <div
      className={`fixed ${className} px-4 py-2 bg-gray-800 rounded-lg w-fit flex items-center gap-2 transition-all duration-300 ${showToast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"} pointer-events-none`}
    >
      {type === "success" ? "✅" : "❌"} {toastMessage}
    </div>
  );
};

export default UseToast;
