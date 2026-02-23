"use client";
import ModeNightIcon from "@mui/icons-material/ModeNight";
import LightModeIcon from "@mui/icons-material/LightMode";
import { Box, IconButton } from "@mui/material";
import { yellow } from "@mui/material/colors";
import { useContext } from "react";
import { ThemeContext } from "@/providers/ThemeProvider/ThemeProvider";
const ThemeSwitch = () => {
  const { theme, setTheme } = useContext(ThemeContext)!;
  return (
    <Box>
      Mode:
      {theme == "light" && (
        <IconButton
          onClick={() => {
            setTheme("dark");
          }}
        >
          <LightModeIcon sx={{ color: yellow[800] }} />
        </IconButton>
      )}
      {theme == "dark" && (
        <IconButton
          onClick={() => {
            setTheme("light");
          }}
        >
          <ModeNightIcon />
        </IconButton>
      )}
    </Box>
  );
};

export default ThemeSwitch;
