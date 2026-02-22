import axios from "axios";
//import store from "../redux-store/store";
//import { logOut } from "../slices/authorizationSlice";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
const AxiosInstance = axios.create({
  baseURL: process.env.BASE_API_URL,
});

/*
AxiosInstance.interceptors.request.use(
  async (config) => {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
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
      //store.dispatch(logOut());
      redirect("/login");
    }
    return Promise.reject(error);
  },
);
*/
export default AxiosInstance;
