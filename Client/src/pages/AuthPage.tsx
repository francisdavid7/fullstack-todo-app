import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function AuthPage() {
  const location = useLocation();

  if (location.pathname === "/auth" || location.pathname === "/auth/") {
    return <Navigate to="login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white flex">
      {/* LEFT SECTION */}
      <div className="hidden lg:flex w-1/2 relative p-10 items-end">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-black" />

        <div className="relative z-10 max-w-md space-y-6">
          <p className="text-xs tracking-widest text-gray-400">DAILY MANTRA</p>

          <h1 className="text-4xl font-semibold leading-tight">
            "The way to get started is to quit talking and begin doing."
          </h1>

          <p className="text-gray-400 text-sm">— Walt Disney</p>

          <div className="flex gap-10 pt-10 text-sm text-gray-400">
            <div>
              <p className="text-white font-semibold">12k+</p>
              <p>ACTIVE USERS</p>
            </div>
            <div>
              <p className="text-white font-semibold">4.9/5</p>
              <p>RATING</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex flex-col w-full lg:w-1/2 items-center justify-center px-6">
        <Outlet />

        <div className="w-full max-w-md space-y-6">
          <div className="flex justify-center gap-6 text-xs text-gray-600 pt-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>System Status</span>
          </div>
        </div>
      </div>
    </div>
  );
}
