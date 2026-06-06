import { DataGrid } from "@mui/x-data-grid";
import { IconButton, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function ProdutosGrid({ produtos, abrirEdicao, excluir }) {
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const columns = [
    {
      field: "produto",
      headerName: "Produto",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 200 : undefined,
    },
    {
      field: "tamanho_idade",
      headerName: "Tamanho",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 150 : undefined,
    },
    {
      field: "quantidade",
      headerName: "Qtd",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 120 : undefined,
    },
    {
      field: "preco_compra",
      headerName: "Compra",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 150 : undefined,
    },
    {
      field: "preco_venda",
      headerName: "Venda",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 150 : undefined,
    },
    {
      field: "acoes",
      headerName: "Ações",
      width: isMobile ? 140 : 120,
      renderCell: (params) => (
        <>
          <IconButton
            color="primary"
            onClick={() => abrirEdicao(params.row)}
          >
            <EditIcon />
          </IconButton>

          <IconButton
            color="error"
            onClick={() => excluir(params.row.id)}
          >
            <DeleteIcon />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: 600,
      }}
    >
      <DataGrid
        rows={produtos}
        columns={columns}
        pageSizeOptions={[10, 20, 50]}
      />
    </div>
  );
}

export default ProdutosGrid;