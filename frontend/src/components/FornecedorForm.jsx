import {
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
} from "@mui/material";

import AddCircleIcon from "@mui/icons-material/AddCircle";

function FornecedorForm({
  formFornecedor,
  handleFornecedorChange,
  salvarFornecedor,
}) {
  return (
    <Paper
      elevation={4}
      sx={{
        p: 3,
        borderRadius: 4,
        mb: 3,
      }}
    >
      <Typography
        variant="h5"
        gutterBottom
      >
        🏢 Cadastrar Fornecedor
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Nome"
            name="nome"
            value={formFornecedor.nome}
            onChange={handleFornecedorChange}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Telefone"
            name="telefone"
            value={formFornecedor.telefone}
            onChange={handleFornecedorChange}
            inputProps={{ min: 0 }}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Contato"
            name="contato"
            value={formFornecedor.contato}
            onChange={handleFornecedorChange}
            inputProps={{ min: 0 }}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Instagram / Site"
            name="instagram"
            value={formFornecedor.instagram}
            onChange={handleFornecedorChange}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="O que comprou?"
            name="quemcomprou"
            value={formFornecedor.quemcomprou}
            onChange={handleFornecedorChange}
          />
        </Grid>
      </Grid>

      <Button
        variant="contained"
        startIcon={<AddCircleIcon />}
        onClick={salvarFornecedor}
        sx={{ mt: 3 }}
      >
        Salvar Fornecedor
      </Button>
    </Paper>
  );
}

export default FornecedorForm;