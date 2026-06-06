import axios from "axios";

const API = "http://localhost:3001/fornecedores";

export const listarFornecedores = () =>
  axios.get(API);

export const criarFornecedor = (dados) =>
  axios.post(API, dados);

export const atualizarFornecedor = (id, dados) =>
  axios.put(`${API}/${id}`, dados);

export const excluirFornecedor = (id) =>
  axios.delete(`${API}/${id}`);