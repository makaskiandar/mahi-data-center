import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import Loader from "../Loader/Loader";

export default function ProtectedRoute() {
  const { teacher, loading } = useAuth();

  if (loading) return <Loader text="Checking session..." />;
  if (!teacher) return <Navigate to="/login" replace />;
  return <Outlet />;
}