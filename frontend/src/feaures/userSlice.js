import { createSlice } from "@reduxjs/toolkit";



const initialState = {
  isSignUp: false,
  isLoggedIn: false,
  loginMode: true,
  formData: {
    name: "",
    email: "",
    password: "",
    role: "customer",
    is_check: false,
  },
  currentUser:  null,
  token:  null,
  errors: {},
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setErrors: (state, action) => {
      state.errors = action.payload;
    },
    toggleLoginMode: (state) => {
      state.loginMode = !state.loginMode;
      state.errors = {};
    },
    signUp: (state) => {
      state.isSignUp = true;
    },
    login: (state) => {
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.isSignUp = false;
      state.currentUser = null;
      state.token = null;
    },
    resetForm: (state) => {
      state.formData = initialState.formData;
      state.errors = {};
    },
    setUser: (state, action) => {
      state.currentUser = action.payload.user;
      state.token = action.payload.token;
      state.isLoggedIn = !!action.payload.user;
    },
  },
});

export const {
  setFormData,
  setErrors,
  toggleLoginMode,
  signUp,
  login,
  logout,
  resetForm,
  setUser,
} = userSlice.actions;

export default userSlice.reducer;
