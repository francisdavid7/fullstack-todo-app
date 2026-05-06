import Input from "./Input";
import SocialButton from "./SocialButton";
import type { FormDataTypes } from "./RegisterForm";
import { useEffect, useState, type SyntheticEvent } from "react";
import { useAuth } from "../../hooks/UseAuth";
import { useNavigate } from "react-router-dom";
import UseToast from "../../hooks/UseToast";

const LoginForm = () => {
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState("");
  const [formData, setFormData] = useState<FormDataTypes>({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const { loginUser, loading, setLoading } = useAuth();

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();

    const { email, password } = formData;
    const isValid = [email, password].every((field) => field.trim() !== "");

    if (!isValid) {
      alert("All fields are required!");
      return;
    }

    try {
      const result = await loginUser(formData);
      console.log(result);

      setShowToast(true);
      setToastMessage(result.message);
      navigate("/dashboard", { replace: true });
      setLoading(false);
    } catch (error: any) {
      if (error.response) {
        setShowToast(true);
        setToastMessage(error.response.data.message);
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (!toastMessage) return;
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  }, [showToast]);
  return (
    <form
      onSubmit={handleSubmit}
      className="w-full lg:w-[70%] items-center justify-center space-y-6"
    >
      <div>
        <h2 className="text-3xl font-semibold">Welcome back</h2>
        <p className="text-gray-400 text-sm mt-2">
          Enter your credentials to access your workspace.
        </p>
      </div>

      <UseToast
        className="right-20 top-4"
        toastMessage={toastMessage}
        type="success"
        showToast={showToast}
      />

      <div className="space-y-4">
        <Input
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              [e.target.name]: e.target.value,
            }))
          }
          name="email"
          label="Work Email"
          placeholder="name@company.com"
        />

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Password</span>
            <button className="text-purple-400 hover:underline text-xs">
              Forgot Password?
            </button>
          </div>
          <Input
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                [e.target.name]: e.target.value,
              }))
            }
            name="password"
            type="password"
            label=""
            placeholder="••••••••"
          />
        </div>
      </div>

      <button className="w-full bg-linear-to-r from-purple-500 to-blue-500 py-3 rounded-xl font-medium hover:opacity-90 transition">
        Sign In to FocusFlow →
      </button>

      <div className="flex items-center gap-4 text-gray-500 text-xs">
        <div className="flex-1 h-px bg-gray-700" />
        OR CONTINUE WITH
        <div className="flex-1 h-px bg-gray-700" />
      </div>

      <div className="flex gap-4">
        <SocialButton label="Google" />
        <SocialButton label="GitHub" />
      </div>

      <p className="text-sm text-gray-400 text-center">
        Don't have an account?{" "}
        <a
          href="register"
          className="text-purple-400 cursor-pointer hover:underline"
        >
          Create an account
        </a>
      </p>
    </form>
  );
};

export default LoginForm;
