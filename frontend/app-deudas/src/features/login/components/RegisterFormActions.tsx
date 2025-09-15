import { Button, Box } from "@mui/material";
import LoadingButton from "@mui/lab/LoadingButton";

interface RegisterFormActionsProps {
  isLoading: boolean;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isValid: boolean;
}

export const RegisterFormActions = ({
  isLoading,
  onSubmit,
  isValid,
}: RegisterFormActionsProps) => {
  return (
    <Box component="form" onSubmit={onSubmit} sx={{ mt: 3 }}>
      <LoadingButton
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 3, mb: 2 }}
        loading={isLoading}
        disabled={!isValid}
      >
        Registrarse
      </LoadingButton>
    </Box>
  );
};
