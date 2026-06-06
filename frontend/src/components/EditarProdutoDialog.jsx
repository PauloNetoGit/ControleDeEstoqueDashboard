import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

export default function EditarProdutoDialog({
  open,
  produto,
  onClose,
  onSave,
  setProduto,
}) {
  if (!produto) return null;

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Editar Produto</DialogTitle>

      <DialogContent>
        <TextField
          margin="dense"
          fullWidth
          label="Produto"
          value={produto.produto}
          onChange={(e) =>
            setProduto({
              ...produto,
              produto: e.target.value,
            })
          }
        />

        <TextField
          margin="dense"
          fullWidth
          label="Tamanho"
          value={produto.tamanho_idade}
          onChange={(e) =>
            setProduto({
              ...produto,
              tamanho_idade: e.target.value,
            })
          }
        />

        <TextField
          margin="dense"
          fullWidth
          label="Quantidade"
          value={produto.quantidade}
          onChange={(e) =>
            setProduto({
              ...produto,
              quantidade: e.target.value,
            })
          }
        />

        <TextField
          margin="dense"
          fullWidth
          label="Compra"
          value={produto.preco_compra}
          onChange={(e) =>
            setProduto({
              ...produto,
              preco_compra: e.target.value,
            })
          }
        />

        <TextField
          margin="dense"
          fullWidth
          label="Venda"
          value={produto.preco_venda}
          onChange={(e) =>
            setProduto({
              ...produto,
              preco_venda: e.target.value,
            })
          }
        />

      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>

        <Button variant="contained" onClick={onSave}>
          Salvar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
