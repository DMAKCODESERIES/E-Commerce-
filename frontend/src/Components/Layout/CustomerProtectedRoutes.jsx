import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const CustomerRoute = () => {
  const currentUser = useSelector((state) => state.user.currentUser);

 
  const user = currentUser ;

  console.log("Customer :", user);

  if (!user ) {
    return <Navigate to="/login" replace />;
  }

  if (user.userable_type !== "App\\Models\\Customer") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default CustomerRoute;
