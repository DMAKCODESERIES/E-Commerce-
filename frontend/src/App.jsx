import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Shop } from "./pages/Shop";
import { ShopCategory } from "./pages/ShopCategory";
import { Product } from "./pages/Product";
import { Cart } from "./pages/Cart";
import { LoginSignUp } from "./pages/LoginSignUp";
import men_banner from "./Components/Assets/banner_mens.png";
import women_banner from "./Components/Assets/banner_women.png";
import kids_banner from "./Components/Assets/banner_kids.png";
import Admin from "./pages/Admin/Admin";
import Layout from "./Components/Layout/Layout";
import AdminManageUsers from "./pages/Admin/AdminManageUsers";
import { AdminManageProducts } from "./pages/Admin/AdminManageProducts";
import AdminRoute from "./Components/Layout/AdminProtectedRoute";
import UpdateUser from "./Components/Admin/UpdateUser";
import { Add_Products } from "./Components/Admin/Add_Products";
import { Update_Product } from "./Components/Admin/Update_Product";
import { AddLookup } from "./pages/AddLookup";
import CustomerRoute from "./Components/Layout/CustomerProtectedRoutes";

function App() {
  return (
    <div>
      <Routes>
        <Route element={<Layout />}>
          {/* USER ROUTES */}
          <Route path="/" element={<Shop />} />
          <Route
            path="/mens"
            element={<ShopCategory category="men" banner={men_banner} />}
          />
          <Route
            path="/womens"
            element={<ShopCategory category="women" banner={women_banner} />}
          />
          <Route
            path="/kids"
            element={<ShopCategory category="kids" banner={kids_banner} />}
          />

          {/* ////Customer Route */}
          <Route element={<CustomerRoute />}>
            <Route path="/product/:productId" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
          </Route>
          {/* LOGIN */}
          <Route path="/login" element={<LoginSignUp />} />

          {/* ////Admin Route */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<Admin />} />
            <Route
              path="/admin/adminmanageUsers"
              element={<AdminManageUsers />}
            />
            <Route
              path="/admin/adminmanageProducts"
              element={<AdminManageProducts />}
            />
            <Route path="/admin/update/:id" element={<UpdateUser />} />
            <Route path="/admin/addProducts" element={<Add_Products />} />
            <Route
              path="/admin/updateProduct/:id"
              element={<Update_Product />}
            />
            <Route path="/admin/AddLookup" element={<AddLookup />} />
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
