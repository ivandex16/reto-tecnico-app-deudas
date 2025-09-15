import { useEffect } from "react";
import { AppBar, Box, Toolbar as MuiToolbar, Typography } from "@mui/material";
import { useAuthStore } from "../../login/store/useAuthStore";
import PersonIcon from "@mui/icons-material/Person";

import type { ToolbarProps } from "../interfaces";

export const Toolbar = ({ sidebarOpen = true }: ToolbarProps) => {
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    console.log("Current auth state:", { user, isAuthenticated });
    console.log("LocalStorage user:", localStorage.getItem("user"));

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        console.log("Parsed stored user:", parsedUser);

        if (parsedUser && !user) {
          console.log("Setting user in store:", parsedUser);
          useAuthStore.setState({
            user: parsedUser,
            isAuthenticated: true,
          });
        }
      } catch (e) {
        console.error("Error parsing stored user:", e);
      }
    }
  }, [user, isAuthenticated]);

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: "white",
        color: "text.primary",
        boxShadow: 1,
        width: { sm: `calc(100% - ${sidebarOpen ? 240 : 64}px)` },
        ml: { sm: `${sidebarOpen ? 240 : 64}px` },
        zIndex: 1000,
        transition: (theme) =>
          theme.transitions.create(["margin", "width"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
      }}
    >
      <MuiToolbar
        sx={{
          justifyContent: "flex-end",
          minHeight: "64px",
          pr: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            py: 1,
            px: 2,
            borderRadius: 1,
            bgcolor: "rgba(0,0,0,0.04)",
          }}
        >
          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              color: "text.primary",
            }}
          >
            {user?.fullName || "Usuario"}
          </Typography>
          <PersonIcon
            sx={{
              fontSize: 20,
              color: "text.secondary",
            }}
          />
        </Box>
      </MuiToolbar>
    </AppBar>
  );
};
