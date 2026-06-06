import {
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
} from "@mui/material";

import AddCircleIcon from "@mui/icons-material/AddCircle";

function ProdutoForm({
  form,
  handleChange,
  salvar,
  lucroUnitario,
  totalEstimado,
}) {
  return (
    <Paper
      className="form-card"
      elevation={4}
      sx={{ mb: 4 }}
    >
      <Typography
        variant="h5"
        gutterBottom
      >
        📦 Cadastrar Produto
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            label="Produto"
            name="produto"
            value={form.produto}
            onChange={handleChange}
            inputProps={{ min: 0 }}
          />
        </Grid>

        <Grid item xs={12} md={2}>
          <TextField
            fullWidth
            label="Tamanho/Idade"
            name="tamanho_idade"
            value={form.tamanho_idade}
            onChange={handleChange}
            inputProps={{ min: 0 }}
          />
        </Grid>

        <Grid item xs={12} md={2}>
          <TextField
            fullWidth
            type="number"
            label="Quantidade"
            name="quantidade"
            value={form.quantidade}
            onChange={handleChange}
            inputProps={{ min: 0 }}
          />
        </Grid>

        <Grid item xs={12} md={2}>
          <TextField
            fullWidth
            type="number"
            label="Preço Compra"
            name="preco_compra"
            value={form.preco_compra}
            onChange={handleChange}
            inputProps={{ min: 0 }}
          />
        </Grid>

        <Grid item xs={12} md={2}>
          <TextField
            fullWidth
            type="number"
            label="Preço Venda"
            name="preco_venda"
            value={form.preco_venda}
            onChange={handleChange}
            inputProps={{ min: 0 }}
          />
        </Grid>
      </Grid>

      <div style={{ marginTop: 20 }}>
        <Typography>
          <strong>Lucro Unitário:</strong>
          {" "}
          R$ {lucroUnitario.toFixed(2)}
        </Typography>

        <Typography>
          <strong>Total Estimado:</strong>
          {" "}
          R$ {totalEstimado.toFixed(2)}
        </Typography>
      </div>

      <Button
        className="btn-salvar"
        variant="contained"
        size="large"
        startIcon={<AddCircleIcon />}
        onClick={salvar}
        sx={{ mt: 3 }}
      >
        Salvar Produto
      </Button>
    </Paper>
  );
}

export default ProdutoForm;