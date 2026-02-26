"use client";

import { setAuthorization, setUserId } from "@/redux-store/slices/authorizationSlice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const AuthStateUpdate = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");

        if (token) dispatch(setAuthorization(token));
        if (userId) dispatch(setUserId(Number(userId)));
    }, [dispatch]);

    return null;
}

export default AuthStateUpdate;