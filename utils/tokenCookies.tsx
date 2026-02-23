import Cookies from "js-cookie";

export const setToken = (token: string) => {
  Cookies.set("token", token, { secure: true, sameSite: "strict" });
};

export const removeToken = () => {
  Cookies.remove("token");
};

export const getToken = () => {
  return Cookies.get("token");
};
