import { Route, Routes } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import LoginForm from "./components/Auth/LoginForm";
import RegisterForm from "./components/Auth/RegisterForm";
import Dashboard from "./pages/Dashboard";
import { AuthProvider } from "./hooks/UseAuth";
import ProtectedRoutes from "./components/ProtectedRoutes";
import { TodoProvider } from "./hooks/UseTodo";

const App = () => {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/auth" element={<AuthPage />}>
            <Route path="login" element={<LoginForm />} />
            <Route path="register" element={<RegisterForm />} />
          </Route>
          <Route
            path="/dashboard"
            element={
              <ProtectedRoutes>
                <TodoProvider>
                  <Dashboard />
                </TodoProvider>
              </ProtectedRoutes>
            }
          />
        </Routes>
      </AuthProvider>
    </>
  );
};

export default App;
