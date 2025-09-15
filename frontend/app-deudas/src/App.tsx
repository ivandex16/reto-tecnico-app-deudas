import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./routes/AppRoutes";
import { PrintModeProvider } from "./context/PrintModeContext";
import "./theme/print.css";

// Create a custom black and red theme
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#121212", // Black as primary color
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#ff0000", // Red as accent color
      contrastText: "#ffffff",
    },
    error: {
      main: "#ff0000",
    },
    background: {
      default: "#f5f5f5",
      paper: "#ffffff",
    },
  },
  typography: {
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: "none",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <PrintModeProvider>
        <CssBaseline />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </PrintModeProvider>
    </ThemeProvider>
  );
}

export default App;
