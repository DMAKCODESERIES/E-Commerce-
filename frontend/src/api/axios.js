import axios from "axios";
import {store} from '../Store/Store'
const axiosInstance = axios.create({
  baseURL: "http://127.0.0.1:8000",
  timeout: 10000,
});
axiosInstance.interceptors.request.use((config) => {
  const state = store.getState(); 
  const token = state.user.token; 
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;