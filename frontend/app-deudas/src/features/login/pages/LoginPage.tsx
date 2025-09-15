import { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Typography,
  Container,
  Paper,
  Link as MuiLink,
} from "@mui/material";
import { Link } from "react-router-dom";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { LoginFormFields } from "../components/LoginFormFields";
import { LoginFormActions } from "../components/LoginFormActions";
import { useAuthStore } from "../store/useAuthStore";
import { ErrorMessage } from "../../../components/common/ErrorMessage";

function Copyright(props: any) {
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      align="center"
      {...props}
    >
      {"Copyright © "}
      <MuiLink color="inherit" href="https://mui.com/">
        Deudario
      </MuiLink>{" "}
      {new Date().getFullYear()}
      {"."}
    </Typography>
  );
}

export const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const { login, isLoading, error: authError } = useAuthStore();

  // Effect to handle auth store errors
  useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);

  const isFormValid =
    formData.email.trim() !== "" && formData.password.trim() !== "";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    try {
      await login(formData.email, formData.password);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al iniciar sesión";
      setError(message);
    }
  };

  return (
    <>
      <Container component="main" maxWidth="xs">
        <Paper
          elevation={6}
          sx={{
            mt: 8,
            p: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            minWidth: 400,
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Sign in
          </Typography>
          <Box sx={{ mt: 1 }}>
            <LoginFormFields
              email={formData.email}
              password={formData.password}
              handleChange={handleChange}
            />
            <ErrorMessage
              message={error}
              show={error !== null}
              onClose={() => setError(null)}
            />
            <LoginFormActions
              isLoading={isLoading}
              handleSubmit={handleSubmit}
              isValid={isFormValid}
            />
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}
            >
              <MuiLink component={Link} to="#" variant="body2">
                Forgot password?
              </MuiLink>
              <MuiLink component={Link} to="/register" variant="body2">
                {"Don't have an account? Sign Up"}
              </MuiLink>
            </Box>
          </Box>
        </Paper>
        <Copyright sx={{ mt: 8, mb: 4 }} />
      </Container>
    </>
  );
};
