const express = require("express");
const router = express.Router();
const db = require("../config/db");

// LISTAR fornecedores
router.get("/", (req, res) => {
  const sql = `
    SELECT
      id,
      nome,
      telefone,
      contato,
      instagram,
      quemcomprou
    FROM fornecedores
    ORDER BY id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
});

// CADASTRAR
router.post("/", (req, res) => {
  const { nome, telefone, contato, instagram, quemcomprou } = req.body;

  const sql = `
    INSERT INTO fornecedores
    (nome,
      telefone,
      contato,
      instagram,
      quemcomprou)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [nome, telefone, contato, instagram, quemcomprou],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    },
  );
});

// EDITAR
router.put("/:id", (req, res) => {
  const { id } = req.params;

  const { nome, telefone, contato, instagram, quemcomprou } = req.body;

  const sql = `
    UPDATE fornecedores
    SET
      nome = ?,
      telefone = ?,
      contato = ?,
      instagram = ?,
      quemcomprou = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [nome, telefone, contato, instagram, quemcomprou, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    },
  );
});

// EXCLUIR
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM fornecedores WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
});

module.exports = router;
