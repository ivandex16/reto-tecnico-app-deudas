import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  styled,
  useTheme,
  Divider,
  Typography,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import LogoutIcon from "@mui/icons-material/Logout";
import PrintIcon from "@mui/icons-material/Print";
import PaymentsIcon from "@mui/icons-material/Payments";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../login/store/useAuthStore";

import type { SidebarProps, SidebarMenuItem } from "../interfaces";

const drawerWidth = 240;

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
}));

const menuItems: SidebarMenuItem[] = [
  {
    text: "Deudas",
    icon: <AccountBalanceIcon />,
    path: "/dashboard/deudas",
  },
  {
    text: "Imprimir Informe",
    icon: <PrintIcon />,
    path: "/dashboard/print",
  },
];

const Sidebar = ({ open = true, onToggle }: SidebarProps) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuthStore();

  // Función para verificar si un ítem está activo basado en la ruta actual
  const isItemActive = (itemPath: string) => {
    // Verificación exacta
    if (location.pathname === itemPath) {
      return true;
    }

    // Verificación para rutas de creación y edición de deudas
    if (itemPath === "/dashboard/deudas") {
      return location.pathname.startsWith("/dashboard/deudas/");
    }

    return false;
  };

  const handleDrawerToggle = () => {
    onToggle?.();
  };

  const handleNavigate = (item: SidebarMenuItem) => {
    if (item.onClick) {
      item.onClick();
    } else if (item.path) {
      navigate(item.path);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        position: "fixed",
        height: "100vh",
        "& .MuiDrawer-paper": {
          width: open ? drawerWidth : theme.spacing(7),
          overflowX: "hidden",
          backgroundColor: theme.palette.background.paper,
          borderRight: `1px solid ${theme.palette.divider}`,
          transition: theme.transitions.create("width", {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.shortest,
          }),
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 2,
          backgroundColor: theme.palette.primary.main,
          color: theme.palette.primary.contrastText,
          transition: theme.transitions.create(["padding", "height"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.shortest,
          }),
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: open ? "center" : "center",
            width: "100%",
            mb: open ? 1 : 0,
          }}
        >
          <PaymentsIcon
            sx={{
              fontSize: open ? 40 : 28,
              color: "white",
              transition: theme.transitions.create("fontSize"),
            }}
          />
        </Box>

        {open && (
          <Typography
            variant="h5"
            component="div"
            sx={{
              fontWeight: 700,
              letterSpacing: 1,
              fontSize: "1.5rem",
              textAlign: "center",
              transition: theme.transitions.create("opacity"),
              opacity: open ? 1 : 0,
              mb: 0.5,
            }}
          >
            Deudiario
          </Typography>
        )}

        {open && (
          <Typography
            variant="caption"
            sx={{
              opacity: 0.8,
              letterSpacing: 0.5,
              fontSize: "0.75rem",
              transition: theme.transitions.create("opacity"),
            }}
          >
            Control de deudas personal
          </Typography>
        )}
      </Box>

      <DrawerHeader>
        <IconButton onClick={handleDrawerToggle}>
          {!open ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </IconButton>
      </DrawerHeader>
      <Box
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <List sx={{ flexGrow: 1 }}>
          {menuItems.map((item) => {
            const isActive = isItemActive(item.path || "");

            return (
              <ListItemButton
                key={item.text}
                onClick={() => handleNavigate(item)}
                sx={{
                  minHeight: 48,
                  justifyContent: open ? "initial" : "center",
                  px: 2.5,
                  backgroundColor: isActive
                    ? "rgba(25, 118, 210, 0.08)"
                    : "transparent",
                  borderLeft: isActive
                    ? `4px solid ${theme.palette.primary.main}`
                    : "4px solid transparent",
                  "&:hover": {
                    backgroundColor: isActive
                      ? "rgba(25, 118, 210, 0.12)"
                      : "rgba(0, 0, 0, 0.04)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 3 : "auto",
                    justifyContent: "center",
                    color: isActive ? theme.palette.primary.main : "inherit",
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  sx={{
                    opacity: open ? 1 : 0,
                    visibility: open ? "visible" : "hidden",
                    transition: theme.transitions.create([
                      "opacity",
                      "visibility",
                    ]),
                    color: isActive ? theme.palette.primary.main : "inherit",
                    "& .MuiTypography-root": {
                      fontWeight: isActive ? 600 : 400,
                    },
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>

        <Divider />

        {/* Botón de logout */}
        <List>
          <ListItemButton
            onClick={handleLogout}
            sx={{
              minHeight: 48,
              justifyContent: open ? "initial" : "center",
              px: 2.5,
              color: theme.palette.error.main,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: open ? 3 : "auto",
                justifyContent: "center",
                color: "inherit",
              }}
            >
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText
              primary="Cerrar Sesión"
              sx={{
                opacity: open ? 1 : 0,
                visibility: open ? "visible" : "hidden",
                transition: theme.transitions.create(["opacity", "visibility"]),
              }}
            />
          </ListItemButton>
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
