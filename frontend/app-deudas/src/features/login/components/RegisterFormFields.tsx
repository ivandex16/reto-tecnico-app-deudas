import { TextField, Box } from "@mui/material";

interface RegisterFormFieldsProps {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  errorMessage?: string;
  error?: boolean;
}

export const RegisterFormFields = ({
  email,
  password,
  confirmPassword,
  fullName,
  handleChange,
  errorMessage,
  error,
}: RegisterFormFieldsProps) => {
  return (
    <Box sx={{ mt: 1 }}>
      <TextField
        margin="normal"
        required
        fullWidth
        id="fullName"
        label="Nombre completo"
        name="fullName"
        autoComplete="name"
        autoFocus
        value={fullName}
        onChange={handleChange}
      />
      <TextField
        margin="normal"
        required
        fullWidth
        id="email"
        label="Email"
        name="email"
        autoComplete="email"
        value={email}
        onChange={handleChange}
      />
      <TextField
        margin="normal"
        required
        fullWidth
        name="password"
        label="Contraseña"
        type="password"
        id="password"
        autoComplete="new-password"
        value={password}
        onChange={handleChange}
      />
      <TextField
        margin="normal"
        required
        fullWidth
        name="confirmPassword"
        label="Confirmar Contraseña"
        type="password"
        id="confirmPassword"
        autoComplete="new-password"
        value={confirmPassword}
        onChange={handleChange}
        helperText={
          password !== confirmPassword ? "Las contraseñas no coinciden" : ""
        }
        error={password !== confirmPassword}
      />
    </Box>
  );
};
