import axios from "axios";
import store from "../redux-store/store";
import { logOut } from "../slices/authorizationSlice";
import { redirect } from "next/navigation";
import { getToken, removeToken } from "@/utils/tokenCookies";
const AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_API_URL,
});

AxiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

AxiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      store.dispatch(logOut());
      removeToken();
      redirect("/login");
    }
    return Promise.reject(error);
  },
);

export default AxiosInstance;
