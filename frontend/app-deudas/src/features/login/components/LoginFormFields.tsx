import type { FC } from "react";
import { Box, TextField } from "@mui/material";

interface LoginFormFieldsProps {
  email: string;
  password: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const LoginFormFields: FC<LoginFormFieldsProps> = ({
  email,
  password,
  handleChange,
}) => {
  return (
    <Box sx={{ mt: 1 }}>
      <TextField
        margin="normal"
        required
        fullWidth
        id="email"
        label="Email Address"
        name="email"
        autoComplete="email"
        autoFocus
        value={email}
        onChange={handleChange}
      />
      <TextField
        margin="normal"
        required
        fullWidth
        name="password"
        label="Password"
        type="password"
        id="password"
        autoComplete="current-password"
        value={password}
        onChange={handleChange}
      />
    </Box>
  );
};
