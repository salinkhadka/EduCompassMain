import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";
import { useContext } from "react";

function NormalUserRoute() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <>Loading...</>;

  if (!user) return <Navigate to="/login" replace />;

  return <Outlet />;
}

export default NormalUserRoute;