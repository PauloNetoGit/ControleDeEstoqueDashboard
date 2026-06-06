import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
} from "@mui/material";

function EditarFornecedorDialog({
  open,
  fornecedor,
  setFornecedor,
  onClose,
  onSave,
}) {
  if (!fornecedor) return null;

  const handleChange = (e) => {
    setFornecedor({
      ...fornecedor,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        ✏️ Editar Fornecedor
      </DialogTitle>

      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Nome"
              name="nome"
              value={fornecedor.nome || ""}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Telefone"
              name="telefone"
              value={fornecedor.telefone || ""}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Contato"
              name="contato"
              value={fornecedor.contato || ""}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Instagram"
              name="instagram"
              value={fornecedor.instagram || ""}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="O que Comprou"
              name="quemcomprou"
              value={fornecedor.quemcomprou || ""}
              onChange={handleChange}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button
          onClick={onClose}
          color="inherit"
        >
          Cancelar
        </Button>

        <Button
          variant="contained"
          onClick={onSave}
        >
          Salvar Alterações
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default EditarFornecedorDialog;