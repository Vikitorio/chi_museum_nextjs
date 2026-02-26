"use client";
import authApi from "@/api/AuthApi";
import { useRouter } from "next/navigation";
import LoginForm from "@/components/LoginForm/LoginForm";
import { setAuthorization, setUserId } from "@/redux-store/slices/authorizationSlice";
import { useDispatch } from "react-redux";
const LoginPage = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const logIn = async (data: { username: string; password: string }) => {
        const response = await authApi.logIn({
            username: data.username,
            password: data.password,
        });
        if (response && response.access_token) {
            console.log(response);
            dispatch(setUserId(response.userId));
            dispatch(setAuthorization(response.access_token));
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
