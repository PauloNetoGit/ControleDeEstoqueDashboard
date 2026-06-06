import { useEffect, useState } from "react";

import {
  listarFornecedores,
  criarFornecedor,
  atualizarFornecedor,
  excluirFornecedor,
} from "../services/fornecedorService";

function useFornecedores() {
  const [fornecedores, setFornecedores] = useState([]);

  useEffect(() => {
    let ativo = true;

    const buscar = async () => {
      try {
        const response = await listarFornecedores();

        if (ativo) {
          setFornecedores(response.data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    buscar();

    return () => {
      ativo = false;
    };
  }, []);

  const salvarFornecedor = async (dados) => {
  const response = await criarFornecedor(dados);

  const novoFornecedor = {
    id: response.data.insertId, 
    ...dados
  };

  setFornecedores((prev) => [novoFornecedor, ...prev]);

  return response;
};

  const editarFornecedor = async (id, dados) => {
  await atualizarFornecedor(id, dados);

  setFornecedores((prev) =>
    prev.map((item) =>
      item.id === id ? { ...item, ...dados } : item
    )
  );
};

const removerFornecedor = async (id) => {
  await excluirFornecedor(id);

  setFornecedores((prev) =>
    prev.filter((item) => item.id !== id)
  );
};

  return {
    fornecedores,
    salvarFornecedor,
    editarFornecedor,
    removerFornecedor,
  };
}

export default useFornecedores;