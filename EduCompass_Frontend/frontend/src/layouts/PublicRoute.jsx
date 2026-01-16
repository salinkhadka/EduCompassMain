import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";
import { useContext } from "react";

function PublicRoute() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <>Loading...</>;

  // If already logged in, redirect to dashboard
  if (user) return <Navigate to="/" replace />;

  return <Outlet />;
}

export default PublicRoute;