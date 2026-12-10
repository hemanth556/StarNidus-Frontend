import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export default function RequireUser() {
  const signedIn = useSelector((state) => state.user != null);
  return signedIn ? <Outlet /> : <Navigate to="/welcome" replace />;
}
