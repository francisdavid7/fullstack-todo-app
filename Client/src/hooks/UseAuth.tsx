import {
  createContext,
  useContext,
  useEffect,
  useState,
  type SetStateAction,
} from "react";
import api from "../services/axiosInstance";

interface AuthProviderTypes {
  loading: boolean;
  user: any;
  setLoading: React.Dispatch<SetStateAction<boolean>>;
  registerUser: (data: any) => Promise<any>;
  loginUser: (data: any) => Promise<any>;
  loadSession: boolean;
}

const AuthContext = createContext<AuthProviderTypes | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadSession, setLoadSession] = useState(true);

  // Get current user
  const getCurrentUser = async () => {
    try {
      const res = await api.get("/auth/me");
      setUser(res.data.user);
      setLoadSession(false);
    } catch (error: any) {
      if (error.response) {
        console.log(error.response.data.message);
        return;
      }
      console.log(error);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  // Register user
  const registerUser = async (data: any) => {
    setLoading(true);

    const res = await api.post("/auth/register", data);
    localStorage.setItem("accessToken", res.data.token);
    return res.data;
  };

  // Login User
  const loginUser = async (data: any) => {
    setLoading(true);

    const res = await api.post("/auth/login", data);
    localStorage.setItem("accessToken", res.data.token);
    return res.data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        registerUser,
        loginUser,
        loading,
        setLoading,
        loadSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "the useAuth context must be used within the auth provider",
    );
  }

  return context;
};
