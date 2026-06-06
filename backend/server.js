const express = require("express");
const cors = require("cors")

const produtosRoutes = require("./routes/produtos");
const fornecedoresRoutes = require("./routes/fornecedores")

const app = express();

app.use(cors());
app.use(express.json());
app.use("/produtos", produtosRoutes);
app.use("/fornecedores", fornecedoresRoutes)

app.listen(3001, () => {
    console.log("Servidor rodando na porta 3001");
});