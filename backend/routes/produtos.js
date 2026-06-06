const express = require("express");
const router = express.Router();
const db = require("../config/db");

// LISTAR PRODUTOS
router.get("/", (req, res) => {
  const sql = `
    SELECT
      id,
      produto,
      tamanho_idade,
      quantidade,
      preco_compra,
      preco_venda,
      (preco_venda - preco_compra) AS lucro_unitario,
      (preco_venda * quantidade) AS total_estimado,
      ((preco_venda - preco_compra) * quantidade) AS lucro_total
    FROM produtos
    ORDER BY id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
});

// CADASTRAR PRODUTO
router.post("/", (req, res) => {
  const { produto, tamanho_idade, quantidade, preco_compra, preco_venda } =
    req.body;

  const sql = `
    INSERT INTO produtos
    (produto, tamanho_idade, quantidade, preco_compra, preco_venda)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [produto, tamanho_idade, quantidade, preco_compra, preco_venda],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    },
  );
});

// EDITAR PRODUTO
router.put("/:id", (req, res) => {
  const { id } = req.params;

  const { produto, tamanho_idade, quantidade, preco_compra, preco_venda } =
    req.body;

  const sql = `
    UPDATE produtos
    SET
      produto = ?,
      tamanho_idade = ?,
      quantidade = ?,
      preco_compra = ?,
      preco_venda = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [produto, tamanho_idade, quantidade, preco_compra, preco_venda, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    },
  );
});

// EXCLUIR PRODUTO
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM produtos WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
});

module.exports = router;
