import { Stack, Button } from "@mui/material";

function MenuAbas({ aba, setAba }) {
  return (
    <Stack
      direction={{
        xs: "column",
        sm: "row",
      }}
      spacing={2}
      sx={{ mb: 3 }}
    >
      <Button
        variant={aba === "produtos" ? "contained" : "outlined"}
        onClick={() => setAba("produtos")}
      >
        Produtos
      </Button>

      <Button
        variant={aba === "fornecedores" ? "contained" : "outlined"}
        onClick={() => setAba("fornecedores")}
      >
        Fornecedores
      </Button>

      <Button
        variant={aba === "estoque" ? "contained" : "outlined"}
        onClick={() => setAba("estoque")}
      >
        Estoque
      </Button>
    </Stack>
  );
}

export default MenuAbas;