import { useEffect, useState, type SyntheticEvent } from "react";
import Input from "./Input";
import SocialButton from "./SocialButton";
import { useAuth } from "../../hooks/UseAuth";
import UseToast from "../../hooks/UseToast";
import { useNavigate } from "react-router-dom";

export interface FormDataTypes {
  fullName?: string;
  email: string;
  password: string;
}

const RegisterForm = () => {
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState("");
  const [formData, setFormData] = useState<FormDataTypes>({
    fullName: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const { registerUser, loading, setLoading } = useAuth();

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();

    const { fullName, email, password } = formData;
    const isValid = [fullName, email, password].every(
      (field) => field.trim() !== "",
    );

    if (!isValid) {
      alert("All fields are required!");
      return;
    }

    try {
      const result = await registerUser(formData);
      console.log(result);

      setShowToast(true);
      setToastMessage(result.message);
      navigate("/auth/login", { replace: true });
      setLoading(false);
    } catch (error: any) {
      if (error.response) {
        console.log(error.response.data.message);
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
        <h2 className="text-3xl font-semibold">Join FocusFlow</h2>
        <p className="text-gray-400 text-sm mt-2">
          Sign up to get started and take control of your productivity.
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
          label="Full Name"
          name="fullName"
          placeholder="John Doe"
        />

        <Input
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              [e.target.name]: e.target.value,
            }))
          }
          label="Work Email"
          name="email"
          placeholder="name@company.com"
        />

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Create Password</span>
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

      <button className="w-full bg-linear-to-r from-purple-500 to-blue-500 py-3 rounded-xl font-medium hover:opacity-90 transition cursor-pointer">
        {loading ? "Please wait..." : "Join FocusFlow →"}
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
          href="login"
          className="text-purple-400 cursor-pointer hover:underline"
        >
          Sign in
        </a>
      </p>
    </form>
  );
};

export default RegisterForm;
