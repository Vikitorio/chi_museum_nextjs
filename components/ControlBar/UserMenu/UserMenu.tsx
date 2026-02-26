"use client";
import { Box, IconButton, Menu, MenuItem } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux-store/store";
import { useRouter } from "next/navigation";
import { logOut } from "@/redux-store/slices/authorizationSlice";
const UserMenu = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(
        null,
    );
    const toggleUserMenu = (event: React.MouseEvent<HTMLElement>) => {
        setUserMenuAnchor(event.currentTarget);
    };
    const auth = useSelector(
        (state: RootState) => state.authorization.authorizated,
    );
    const logOutAndNavigate = () => {
        dispatch(logOut());
        router.push("/login");
    };

    const goToAuthorization = () => {
        router.push("/login");
    };
    return (
        <Box>
            <IconButton aria-label="Home" color="inherit" onClick={toggleUserMenu}>
                <AccountCircleIcon />
            </IconButton>
            <Menu
                open={Boolean(userMenuAnchor)}
                anchorEl={userMenuAnchor}
                onClose={() => setUserMenuAnchor(null)}
            >
                {auth ? (
                    <MenuItem onClick={logOutAndNavigate}>Log out</MenuItem>
                ) : (
                    <MenuItem onClick={goToAuthorization}>Login</MenuItem>
                )}
            </Menu>
        </Box>
    );
};

export default UserMenu;
