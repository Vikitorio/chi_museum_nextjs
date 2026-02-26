import { AppBar, Button, Box, IconButton, Toolbar } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import AddIcon from "@mui/icons-material/Add";
import Link from "next/link";
import ThemeSwitch from "./ThemeSwitch/ThemeSwitch";
import UserMenu from "./UserMenu/UserMenu";
const ControlBar = () => {
  return (
    <AppBar position="fixed" elevation={0}>
      <Toolbar>
        <Box sx={{ color: "white" }}>
          <Link href="/stripes/1">
            <IconButton aria-label="Stripe" color="inherit">
              <HomeIcon />
            </IconButton>
          </Link>
          <Link href="/my-exhibits">
            <Button variant="text" color="inherit">
              My Posts
            </Button>
          </Link>
          <Link href="/new-exhibit">
            <Button color="inherit" endIcon={<AddIcon />}>
              New Post
            </Button>
          </Link>
        </Box>
        <Box sx={{ marginLeft: "auto", display: "flex" }}>
          <ThemeSwitch />
          <UserMenu />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default ControlBar;
