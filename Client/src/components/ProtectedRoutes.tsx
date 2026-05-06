import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/UseAuth";

const ProtectedRoutes = ({ children }: { children: React.ReactNode }) => {
  const { user, loadSession } = useAuth();

  if (loadSession) return;

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoutes;
