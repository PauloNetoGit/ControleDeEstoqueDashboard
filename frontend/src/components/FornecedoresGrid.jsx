import { DataGrid } from "@mui/x-data-grid";
import { IconButton, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function FornecedoresGrid({
  fornecedores,
  abrirEdicaoFornecedor,
  excluirFornecedor,
}) {
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const columns = [
    {
      field: "nome",
      headerName: "Nome",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 200 : undefined,
    },
    {
      field: "telefone",
      headerName: "Telefone",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 180 : undefined,
    },
    {
      field: "contato",
      headerName: "Contato",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 180 : undefined,
    },
    {
      field: "instagram",
      headerName: "Instagram",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 200 : undefined,
    },
    {
      field: "quemcomprou",
      headerName: "Quem Comprou",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 200 : undefined,
    },
    {
      field: "acoes",
      headerName: "Ações",
      width: isMobile ? 140 : 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <>
          <IconButton
            color="primary"
            onClick={() => abrirEdicaoFornecedor(params.row)}
          >
            <EditIcon />
          </IconButton>

          <IconButton
            color="error"
            onClick={() => excluirFornecedor(params.row.id)}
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
        height: 600,
        width: "100%",
      }}
    >
      <DataGrid
        rows={fornecedores}
        columns={columns}
        pageSizeOptions={[10, 20, 50]}
        disableRowSelectionOnClick
      />
    </div>
  );
}

export default FornecedoresGrid;