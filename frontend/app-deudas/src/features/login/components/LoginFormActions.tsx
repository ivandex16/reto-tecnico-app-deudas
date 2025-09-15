import { Box, Button, Checkbox, FormControlLabel } from "@mui/material";

interface LoginFormActionsProps {
  isLoading: boolean;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isValid: boolean;
}

export const LoginFormActions = ({
  isLoading,
  handleSubmit,
  isValid,
}: LoginFormActionsProps) => {
  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
      <FormControlLabel
        control={<Checkbox value="remember" color="primary" />}
        label="Remember me"
      />
      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 3, mb: 2 }}
        disabled={isLoading || !isValid}
      >
        {isLoading ? "Signing in..." : "Sign In"}
      </Button>
    </Box>
  );
};
