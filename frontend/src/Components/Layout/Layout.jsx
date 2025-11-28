import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "../../Components/Navbar/Navbar";
import { Footer } from "../../Components/Footer/Footer";

const Layout = () => {
  const location = useLocation();

  // Paths where Navbar/Footer should be hidden
  const hideLayout =
    location.pathname === "/login" || location.pathname.startsWith("/admin");

  return (
    <>
      {!hideLayout && <Navbar />}
      <Outlet />
      {!hideLayout && <Footer />}
    </>
  );
};

export default Layout;
