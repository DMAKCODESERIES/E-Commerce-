import "./Navbar.css";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../feaures/userSlice";

export const Navbar = () => {
  const [menu, setMenu] = useState("shop");

  const totalCartItem = useSelector((state) => state.products.totalCartItem);
  const currentUser = useSelector((state) => state.user.currentUser);
 
 
  const login = !!currentUser;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes("womens")) setMenu("womens");
    else if (location.pathname.includes("kids")) setMenu("kids");
    else if (location.pathname.includes("mens")) setMenu("mens");
    else if (location.pathname.includes("admin")) setMenu("admin");
    else setMenu("shop");
  }, [location.pathname]);

  const handleLoginLogout = () => {
    if (login) {
      dispatch(logout());
      navigate("/login");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="logo" />
        <Link to="/">
          <p>SHOPPER</p>
        </Link>
      </div>

      <ul className="nav-menu">
        <li onClick={() => setMenu("shop")}>
          <Link to="/">Shop</Link>
          {menu === "shop" && <hr />}
        </li>

        <li onClick={() => setMenu("mens")}>
          <Link to="/mens">Men</Link>
          {menu === "mens" && <hr />}
        </li>

        <li onClick={() => setMenu("womens")}>
          <Link to="/womens">Womens</Link>
          {menu === "womens" && <hr />}
        </li>

        <li onClick={() => setMenu("kids")}>
          <Link to="/kids">Kids</Link>
          {menu === "kids" && <hr />}
        </li>

    
        {currentUser?.userable_type === "App\\Models\\Admin" && (
          <li onClick={() => setMenu("admin")}>
            <Link to="/admin">Admin</Link>
            {menu === "admin" && <hr />}
          </li>
        )}
      </ul>

      <div className="nav-login-cart">
        <button onClick={handleLoginLogout}>
          {login ? "Log Out" : "Log In"}
        </button>

        <Link to="/cart">
          <img src={cart_icon} alt="cart-icon" />
        </Link>
     {login? <div className="nav-cart-count">{totalCartItem}</div>: <div className="nav-cart-count">{0}</div>}
       
      </div>
    </div>
  );
};
