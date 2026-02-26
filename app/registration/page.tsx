"use client"
import userApi from "@/api/UserApi";
import RegisterForm from "@/components/RegisterForm/RegisterForm";
import { useRouter } from 'next/navigation'
const RegistrationPage = () => {
    const router = useRouter();
    const createUser = async (data: { username: string; password: string }) => {
        const response = await userApi.userRegister({
            username: data.username,
            password: data.password,
        });
        if (response.status == 201) {
            router.push("/login");
        }
    };
    return <RegisterForm onSubmit={createUser} />;
};

export default RegistrationPage;
