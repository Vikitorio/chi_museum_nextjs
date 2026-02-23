"use client";
import authApi from "../../api/AuthApi";
import { useDispatch } from "react-redux";
import { setAuthorization, setUserId } from "../../slices/authorizationSlice";
import { useRouter } from "next/navigation";

import LoginForm from "../../components/LoginForm/LoginForm";
import { setToken } from "@/utils/tokenCookies";
const LoginPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const logIn = async (data: { username: string; password: string }) => {
    const response = await authApi.logIn({
      username: data.username,
      password: data.password,
    });
    if (response && response.access_token) {
      dispatch(setAuthorization());
      dispatch(setUserId(response.userId));
      setToken(response.access_token);
      router.push("/");
    }
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        backgroundColor: "red",
      }}
    >
      <LoginForm onSubmit={logIn} />
    </div>
  );
};

export default LoginPage;
