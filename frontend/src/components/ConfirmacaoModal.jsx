import {
  Dialog,
  DialogContent,
  Typography,
  Button,
  Box,
} from "@mui/material";

import WarningAmberIcon from "@mui/icons-material/WarningAmber";

function ConfirmacaoModal({
  open,
  mensagem,
  onConfirm,
  onCancel,
}) {
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth="xs"
      fullWidth
    >
      <DialogContent
        sx={{
          textAlign: "center",
          py: 4,
        }}
      >
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            backgroundColor: "#f9a825",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
          }}
        >
          <WarningAmberIcon
            sx={{
              fontSize: 50,
              color: "#fff",
            }}
          />
        </Box>

        <Typography
          variant="h4"
          sx={{ mb: 2 }}
        >
          Atenção
        </Typography>

        <Typography
          variant="body1"
          sx={{ mb: 4 }}
        >
          {mensagem}
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <Button
            variant="outlined"
            onClick={onCancel}
          >
            Cancelar
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={onConfirm}
          >
            Excluir
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default ConfirmacaoModal;