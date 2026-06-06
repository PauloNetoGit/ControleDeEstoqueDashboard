import { DataGrid } from "@mui/x-data-grid";
import { useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";

function EstoqueGrid({ produtos }) {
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
      headerName: "Quantidade",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 150 : undefined,
    },
    {
      field: "status",
      headerName: "Status",
      flex: isMobile ? undefined : 1,
      width: isMobile ? 180 : undefined,
      valueGetter: (_, row) => {
        const quantidade = Number(row.quantidade);

        if (quantidade === 0) {
          return "🔴 Esgotado";
        }

        if (quantidade <= 5) {
          return "🟡 Estoque Baixo";
        }

        return "🟢 Em Estoque";
      },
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
        rows={produtos}
        columns={columns}
        pageSizeOptions={[10, 20, 50]}
        disableRowSelectionOnClick
      />
    </div>
  );
}

export default EstoqueGrid;