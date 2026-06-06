import axios from "axios";

const API = "http://localhost:3001/produtos";

export const listarProdutos = () =>
  axios.get(API);

export const criarProduto = (dados) =>
  axios.post(API, dados);

export const atualizarProduto = (id, dados) =>
  axios.put(`${API}/${id}`, dados);

export const excluirProduto = (id) =>
  axios.delete(`${API}/${id}`);