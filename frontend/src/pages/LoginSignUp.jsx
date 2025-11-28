import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  setFormData,
  setErrors,
  toggleLoginMode,
  signUp as signUpAction,
  login as loginAction,
  setUser,
  resetForm,
} from "../feaures/userSlice";
import "./css/LoginSignUp.css";

export const LoginSignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loginMode, formData, errors } = useSelector((state) => state.user);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    dispatch(
      setFormData({
        [name]: type === "checkbox" ? checked : value,
      })
    );
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(setErrors({}));
    
    try {
      const res = await axios.post(
        `http://127.0.0.1:8000/api/auth/${loginMode ? "login" : "register"}`,
        formData,
        { headers: { "Content-Type": "application/json" } }
      );
      
      const user = res.data.user;
      const token = res.data.token;


      // Save user + token to Redux 
      dispatch(setUser({ user, token }));

     ///signup
      if (!loginMode) {
        dispatch(signUpAction());
        dispatch(resetForm());
        dispatch(toggleLoginMode()); 
        return;
      }

      // LOGIN FLOW
      dispatch(loginAction());
      dispatch(resetForm()); 

      if (user.userable_type === "App\\Models\\Admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      if (error.response && error.response.status === 422) {
        dispatch(setErrors(error.response.data.errors || {}));
      } else if (error.response) {
        console.error("Backend error:", error.response.data);
        alert("Invalid Credentials");
        dispatch(resetForm());
      } else {
        console.error("Axios error", error.message);
        dispatch(resetForm());
      }
    }
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{loginMode ? "Login" : "Sign Up"}</h1>
        <form onSubmit={handleSubmit}>
          <div className="loginsignup-fields">
            {!loginMode && (
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? "input-error" : ""}
                />
                {errors.name && <p className="error-text">{errors.name[0]}</p>}
              </div>
            )}

            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? "input-error" : ""}
              />
              {errors.email && <p className="error-text">{errors.email[0]}</p>}
            </div>

            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? "input-error" : ""}
              />
              {errors.password && (
                <p className="error-text">{errors.password[0]}</p>
              )}
            </div>
          </div>

          {!loginMode && (
            <>
              <div className="loginsignup-role">
                <label>
                  <input
                    type="radio"
                    name="role"
                    value="admin"
                    checked={formData.role === "admin"}
                    onChange={handleChange}
                  />
                  Admin
                </label>
                <label>
                  <input
                    type="radio"
                    name="role"
                    value="customer"
                    checked={formData.role === "customer"}
                    onChange={handleChange}
                  />
                  Customer
                </label>
                {errors.role && <p className="error-text">{errors.role[0]}</p>}
              </div>

              <div className="loginsignup-agree">
                <input
                  type="checkbox"
                  name="is_check"
                  checked={formData.is_check}
                  onChange={handleChange}
                />
                <p>By continuing, I agree to the Terms & Privacy Policy.</p>
                {errors.is_check && (
                  <p className="error-text">{errors.is_check[0]}</p>
                )}
              </div>
            </>
          )}

          <button type="submit">{loginMode ? "Login" : "Sign Up"}</button>

          <p>
            {loginMode ? "Don’t have an account?" : "Already have an account?"}{" "}
            <span onClick={() => dispatch(toggleLoginMode())}>
              {loginMode ? "Sign Up" : "Login"}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};
