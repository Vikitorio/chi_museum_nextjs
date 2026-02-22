import ApiWrapper from "./ApiWrapper";

import { cookies } from "next/headers"
class AuthApi extends ApiWrapper {
  constructor(rootUrl: string) {
    super(rootUrl);
  }
  async logIn(data: { username: string; password: string }) {
    const response = await this.post<{
      userName: string;
      userId: string;
      access_token: string;
    }>("/auth/login", data);
    if (response.status == 200) {
      const cookieStore = await cookies()
      cookieStore.set("token", response.data.access_token, {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
      })
      return response.data;
    }

  }
}

const authApi = new AuthApi("api");
export default authApi;
