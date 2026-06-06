import InventoryIcon from "@mui/icons-material/Inventory";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import CategoryIcon from "@mui/icons-material/Category";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

import { Box, Card, CardContent, Typography, Paper } from "@mui/material";

function Dashboard({ produtos, fornecedores, valorEstoque, lucroTotal }) {
  const totalProdutos = produtos?.length || 0;

  const totalItens = (produtos || []).reduce(
    (total, item) => total + Number(item.quantidade || 0),
    0,
  );

  const estoqueBaixo = (produtos || []).filter(
    (item) => Number(item.quantidade) > 0 && Number(item.quantidade) <= 3,
  ).length;

  const totalFornecedores = fornecedores?.length || 0;

  const cards = [
    {
      titulo: "Produtos",
      valor: totalProdutos,
      cor: "#1976d2",
      icon: (
        <CategoryIcon sx={{ fontSize: { xs: 32, md: 42 }, color: "#ffffff" }} />
      ),
    },
    {
      titulo: "Itens em Estoque",
      valor: totalItens,
      icon: (
        <ShoppingBagIcon
          sx={{ fontSize: { xs: 32, md: 42 }, color: "#7b1fa2" }}
        />
      ),
    },
    {
      titulo: "Valor Estoque",
      valor: `R$ ${(valorEstoque || 0).toFixed(2)}`,
      valorFontSize: "1.4rem",
      icon: (
        <InventoryIcon
          sx={{ fontSize: { xs: 32, md: 42 }, color: "#0288d1" }}
        />
      ),
    },
    {
      titulo: "Lucro Potencial",
      valor: `R$ ${(lucroTotal || 0).toFixed(2)}`,
      valorFontSize: "1.4rem",
      icon: (
        <AccountBalanceWalletIcon
          sx={{
            fontSize: { xs: 32, md: 42 },
            color: "#2e7d32",
          }}
        />
      ),
    },
    {
      titulo: "Estoque Baixo",
      valor: estoqueBaixo,
      icon: (
        <WarningAmberIcon
          sx={{ fontSize: { xs: 32, md: 42 }, color: "#ef6c00" }}
        />
      ),
    },
    {
      titulo: "Fornecedores",
      valor: totalFornecedores,
      icon: (
        <LocalShippingIcon
          sx={{ fontSize: { xs: 32, md: 42 }, color: "#6d4c41" }}
        />
      ),
    },
  ];

  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        mb: 3,
        display: "flex",
        justifyContent: "center",
        borderRadius: "24px !important",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 2,
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {cards.map((card) => (
          <Card
            key={card.titulo}
            elevation={2}
            sx={{
              flex: {
                xs: "1 1 calc(50% - 8px)",
                md: "1 1 180px",
              },
              minWidth: {
                xs: "140px",
                md: "180px",
              },
              height: {
                xs: 150,
                md: 180,
              },
              backgroundColor: card.cor || "#fff",
              color: card.cor ? "#fff" : "#000",
              borderRadius: 3,
            }}
          >
            <CardContent
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                height: "100%",
                p: 2,
              }}
            >
              {card.icon}

              <Typography
                sx={{
                  mt: 1,
                  fontSize: {
                    xs: "0.85rem",
                    md: "1rem",
                  },
                  fontWeight: 500,
                }}
              >
                {card.titulo}
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  fontWeight: "bold",
                  fontSize: {
                    xs: "1.2rem",
                    md: card.valorFontSize || "2rem",
                  },
                  lineHeight: 1.2,
                }}
              >
                {card.valor}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Paper>
  );
}

export default Dashboard;
