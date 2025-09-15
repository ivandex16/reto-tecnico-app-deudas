import { useState, useEffect } from "react";
import {
  Avatar,
  Box,
  Typography,
  Container,
  Paper,
  Link as MuiLink,
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { RegisterFormFields } from "../components/RegisterFormFields";
import { RegisterFormActions } from "../components/RegisterFormActions";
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

interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
}

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegisterFormData>({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
  });
  const [error, setError] = useState<string | null>(null);
  const { register, isLoading, error: authError, clearError } = useAuthStore();

  // Effect to handle auth store errors
  useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);

  // Cleanup effect when component unmounts
  useEffect(() => {
    return () => {
      clearError(); // Limpiar error del store cuando el componente se desmonta
    };
  }, [clearError]);

  const isFormValid =
    formData.email.trim() !== "" &&
    formData.password.trim() !== "" &&
    formData.confirmPassword.trim() !== "" &&
    formData.fullName.trim() !== "" &&
    formData.password === formData.confirmPassword;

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

    if (!isFormValid) {
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    try {
      await register(formData.email, formData.password, formData.fullName);
      // Solo navegamos si no hay error (el catch se ejecutará si hay error)
      navigate("/login");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al registrar usuario";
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
          <Avatar sx={{ m: 1, bgcolor: "primary.main" }}>
            <PersonAddIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Registro
          </Typography>
          <Box sx={{ mt: 3 }}>
            <RegisterFormFields
              email={formData.email}
              password={formData.password}
              confirmPassword={formData.confirmPassword}
              fullName={formData.fullName}
              handleChange={handleChange}
            />
            <ErrorMessage
              message={error}
              show={error !== null}
              onClose={() => {
                setError(null);
                clearError(); // Limpiar error del store cuando se cierra manualmente
              }}
            />
            <RegisterFormActions
              isLoading={isLoading}
              onSubmit={handleSubmit}
              isValid={isFormValid}
            />
            <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
              <MuiLink component={Link} to="/login" variant="body2">
                ¿Ya tienes una cuenta? Inicia sesión
              </MuiLink>
            </Box>
          </Box>
        </Paper>
        <Copyright sx={{ mt: 8, mb: 4 }} />
      </Container>
    </>
  );
};
