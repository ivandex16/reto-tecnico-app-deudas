import { Alert, Collapse } from "@mui/material";

interface ErrorMessageProps {
  message: string | null;
  show: boolean;
  onClose?: () => void;
}

export const ErrorMessage = ({ message, show, onClose }: ErrorMessageProps) => {
  return (
    <Collapse in={show}>
      <Alert severity="error" onClose={onClose} sx={{ mt: 2, mb: 2 }}>
        {message}
      </Alert>
    </Collapse>
  );
};
