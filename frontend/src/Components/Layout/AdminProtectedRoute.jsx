import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {
  const currentUser = useSelector((state) => state.user.currentUser);

  const user = currentUser ;


  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.userable_type !== "App\\Models\\Admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default AdminRoute;
