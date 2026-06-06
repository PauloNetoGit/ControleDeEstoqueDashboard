import {
  Dialog,
  DialogContent,
  Typography,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function SucessoModal({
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
        <CheckCircleIcon
          sx={{
            fontSize: 90,
            color: "#4caf50",
            animation:
              "pulse 0.8s ease-in-out",
          }}
        />

        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ mt: 2 }}
        >
          Sucesso!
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

export default SucessoModal;