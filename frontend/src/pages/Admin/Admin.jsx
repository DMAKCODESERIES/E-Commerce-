import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../feaures/userSlice";

export const Admin = () => {
   const login = useSelector((state) => state.user.isLoggedIn);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLoginLogout = () => {
    if (login) {
      dispatch(logout());
      navigate("/login");
    } else {
      navigate("/login");
    }
  };
  return (
    <div className="container text-center mt-5">

      {/* Admin Title */}
      <h1 className="mb-4 fw-bold">Admin Dashboard</h1>

      {/* Welcome Card */}
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h3 className="mb-3">Welcome, Admin 👋</h3>
        <p className="text-muted">
          Use the buttons below to manage the website content.
        </p>

        {/* Buttons */}
        <div className="d-flex flex-column gap-3 mt-4">

          <Link to="/admin/adminmanageUsers" className="btn btn-primary btn-lg">
            Manage Users
          </Link>

          <Link to="/admin/adminmanageProducts" className="btn btn-success btn-lg">
            Manage Products
          </Link>
          <button onClick={handleLoginLogout} className="btn btn-danger btn-lg">
            Logout
          </button>

        </div>
      </div>

    </div>
  );
};

export default Admin;
