import {
  Dialog,
  DialogContent,
  Typography,
} from "@mui/material";

import ErrorIcon from "@mui/icons-material/Error";

function ErroModal({
  open,
  mensagem,
}) {
  return (
    <Dialog
      open={open}
      maxWidth="xs"
      fullWidth
    >
      <DialogContent
        sx={{
          textAlign: "center",
          padding: "40px",
        }}
      >
        <ErrorIcon
          sx={{
            fontSize: 90,
            color: "#f44336",
            animation:
              "pulse 0.8s ease-in-out",
          }}
        />

        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ mt: 2 }}
        >
          Erro
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          {mensagem}
        </Typography>
      </DialogContent>
    </Dialog>
  );
}

export default ErroModal;